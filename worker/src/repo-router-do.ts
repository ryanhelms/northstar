// Per-repository SQLite-backed Cloudflare Durable Object (RepoRouterDO).
// Provides durable cross-isolate delivery deduplication (IdempotencyLedger),
// alarm-driven burst coalescing (WebhookBurstAggregator), Dead Letter storage,
// and fault-isolated Recipient List fan-out.

import { DurableObject } from 'cloudflare:workers';
import {
  WebhookProcessor,
  type IncomingWebhookRequest,
  type WebhookDispatchAction,
  type WebhookRoutingDecision,
} from '../../lib/core/webhook-router.mts';
import {
  AgentBusIngressAdapter,
  GitHubRepositoryDispatchAdapter,
  RecipientListDispatcher,
  type OutboundDispatchResult,
} from './dispatchers.ts';

export interface WorkerRuntimeEnv extends Omit<Env, 'ALLOWED_REPOS' | 'BURST_WINDOW_MS' | 'PAUSE_DISPATCH'> {
  ALLOWED_REPOS?: string;
  BURST_WINDOW_MS?: string;
  PAUSE_DISPATCH?: string;
  GITHUB_WEBHOOK_SECRET?: string;
  AGENT_BUS_WEBHOOK_SECRET?: string;
  GITHUB_DISPATCH_TOKEN?: string;
  AGENT_BUS_INGRESS_URL?: string;
  ADMIN_STATUS_TOKEN?: string;
}

export interface DurableProcessResult {
  readonly decision: WebhookRoutingDecision;
  readonly persisted: boolean;
  readonly queuedForBurst: boolean;
  readonly paused: boolean;
  readonly outboundResults: readonly OutboundDispatchResult[];
}

export interface DurableRepoStatus {
  readonly deliveryCount: number;
  readonly pendingBurstCount: number;
  readonly deadLetterCount: number;
  readonly agentBusEventCount: number;
  readonly paused: boolean;
}

export class RepoRouterDO extends DurableObject<WorkerRuntimeEnv> {
  readonly #processor = new WebhookProcessor();

  constructor(ctx: DurableObjectState, env: WorkerRuntimeEnv) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS deliveries (
          delivery_id TEXT PRIMARY KEY,
          event TEXT NOT NULL,
          rule_matched TEXT NOT NULL,
          accepted INTEGER NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS burst_queue (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          repo TEXT NOT NULL,
          delivery_id TEXT NOT NULL,
          action_json TEXT NOT NULL,
          enqueued_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS dead_letters (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          channel TEXT NOT NULL,
          reason TEXT NOT NULL,
          detail TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS agent_bus_events (
          delivery_id TEXT PRIMARY KEY,
          event TEXT NOT NULL,
          payload_json TEXT NOT NULL,
          received_at TEXT NOT NULL
        );
      `);
    });
  }

  #buildDispatcher(): RecipientListDispatcher {
    return new RecipientListDispatcher([
      new AgentBusIngressAdapter(this.env.AGENT_BUS_INGRESS_URL, this.env.AGENT_BUS_WEBHOOK_SECRET),
      new GitHubRepositoryDispatchAdapter(this.env.GITHUB_DISPATCH_TOKEN),
    ]);
  }

  #isPaused(): boolean {
    return String(this.env.PAUSE_DISPATCH ?? 'false').toLowerCase() === 'true';
  }

  #burstWindowMs(): number {
    const parsed = Number.parseInt(String(this.env.BURST_WINDOW_MS ?? '300000'), 10);
    return Number.isFinite(parsed) && parsed >= 5000 ? parsed : 300_000;
  }

  async processDelivery(req: IncomingWebhookRequest): Promise<DurableProcessResult> {
    // Stage 1: Durable cross-isolate IdempotencyLedger lookup in SQLite
    const existing = this.ctx.storage.sql
      .exec<{ delivery_id: string }>('SELECT delivery_id FROM deliveries WHERE delivery_id = ?', req.deliveryId)
      .toArray();

    if (existing.length > 0) {
      // Synthesize idempotent duplicate decision without re-dispatching
      const duplicateDecision = await this.#processor.process({ ...req, deliveryId: `${req.deliveryId}:dup-probe` });
      return {
        decision: {
          ...duplicateDecision,
          accepted: false,
          duplicate: true,
          ruleMatched: 'duplicate-delivery-ignored',
          dispatches: [],
        },
        persisted: true,
        queuedForBurst: false,
        paused: this.#isPaused(),
        outboundResults: [],
      };
    }

    // Stage 2: Pure EIP Content-Based Router evaluation (signature already verified at edge)
    const decision = await this.#processor.process(req);
    const nowIso = new Date().toISOString();

    // Stage 3: Persist BEFORE returning 202 so delivery survives isolate eviction
    this.ctx.storage.sql.exec(
      'INSERT INTO deliveries (delivery_id, event, rule_matched, accepted, created_at) VALUES (?, ?, ?, ?, ?)',
      req.deliveryId,
      req.event,
      decision.ruleMatched,
      decision.accepted ? 1 : 0,
      nowIso,
    );

    if (!decision.accepted) {
      return {
        decision,
        persisted: true,
        queuedForBurst: false,
        paused: this.#isPaused(),
        outboundResults: [],
      };
    }

    const immediateActions: WebhookDispatchAction[] = [];
    const batchedActions: WebhookDispatchAction[] = [];
    for (const d of decision.dispatches) {
      if (d.target === 'debounce-aggregator' || d.priority === 'batched') {
        batchedActions.push(d);
      } else {
        immediateActions.push(d);
      }
    }

    let queuedForBurst = false;
    if (batchedActions.length > 0) {
      const repoName = decision.envelope.payload.repo;
      for (const action of batchedActions) {
        this.ctx.storage.sql.exec(
          'INSERT INTO burst_queue (repo, delivery_id, action_json, enqueued_at) VALUES (?, ?, ?, ?)',
          repoName,
          req.deliveryId,
          JSON.stringify(action),
          nowIso,
        );
      }
      queuedForBurst = true;
      const existingAlarm = await this.ctx.storage.getAlarm();
      if (existingAlarm === null) {
        await this.ctx.storage.setAlarm(Date.now() + this.#burstWindowMs());
      }
    }

    const paused = this.#isPaused();
    let outboundResults: OutboundDispatchResult[] = [];
    if (!paused && immediateActions.length > 0) {
      const dispatcher = this.#buildDispatcher();
      outboundResults = await dispatcher.fanOut({
        repo: decision.envelope.payload.repo,
        deliveryId: req.deliveryId,
        ruleMatched: decision.ruleMatched,
        dispatches: immediateActions,
      });
      for (const res of outboundResults) {
        if (!res.ok) {
          this.ctx.storage.sql.exec(
            'INSERT INTO dead_letters (channel, reason, detail, created_at) VALUES (?, ?, ?, ?)',
            res.channel,
            `dispatch-failed:${decision.ruleMatched}`,
            `${req.deliveryId}: ${res.detail ?? 'unknown error'}`,
            nowIso,
          );
        }
      }
    }

    return { decision, persisted: true, queuedForBurst, paused, outboundResults };
  }

  async recordAgentBusEvent(input: {
    readonly deliveryId: string;
    readonly event: string;
    readonly payloadJson: string;
  }): Promise<{ readonly ok: true; readonly duplicate: boolean }> {
    const existing = this.ctx.storage.sql
      .exec<{ delivery_id: string }>('SELECT delivery_id FROM agent_bus_events WHERE delivery_id = ?', input.deliveryId)
      .toArray();
    if (existing.length > 0) return { ok: true, duplicate: true };
    this.ctx.storage.sql.exec(
      'INSERT INTO agent_bus_events (delivery_id, event, payload_json, received_at) VALUES (?, ?, ?, ?)',
      input.deliveryId,
      input.event,
      input.payloadJson,
      new Date().toISOString(),
    );
    return { ok: true, duplicate: false };
  }

  /** Durable Object alarm handler flushing coalesced burst_queue events in one batch. */
  override async alarm(): Promise<void> {
    if (this.#isPaused()) {
      await this.ctx.storage.setAlarm(Date.now() + this.#burstWindowMs());
      return;
    }
    const rows = this.ctx.storage.sql
      .exec<{ id: number; repo: string; delivery_id: string; action_json: string }>(
        'SELECT id, repo, delivery_id, action_json FROM burst_queue ORDER BY id ASC',
      )
      .toArray();

    if (rows.length === 0) return;

    const repo = rows[0]!.repo;
    const actions: WebhookDispatchAction[] = rows.map((r) => JSON.parse(r.action_json) as WebhookDispatchAction);
    const maxId = rows[rows.length - 1]!.id;
    const batchDeliveryId = `batch-${Date.now()}-${rows.length}`;
    const dispatcher = this.#buildDispatcher();

    const results = await dispatcher.fanOut({
      repo,
      deliveryId: batchDeliveryId,
      ruleMatched: 'burst-aggregator-flush',
      coalescedCount: rows.length,
      dispatches: [
        {
          target: 'tri-agent-swarm',
          priority: 'normal',
          autonomyMode: 'full-auto',
          repo,
          focusPrompt: `Coalesced ${rows.length} batched repository event(s): ${actions.map((a) => a.focusPrompt ?? a.reason).slice(0, 5).join(' | ')}`,
          reason: `Durable Object alarm flushed ${rows.length} coalesced events.`,
        },
        ...actions,
      ],
    });

    const nowIso = new Date().toISOString();
    for (const res of results) {
      if (!res.ok) {
        this.ctx.storage.sql.exec(
          'INSERT INTO dead_letters (channel, reason, detail, created_at) VALUES (?, ?, ?, ?)',
          res.channel,
          'alarm-flush-failed',
          `${batchDeliveryId}: ${res.detail ?? 'unknown'}`,
          nowIso,
        );
      }
    }

    this.ctx.storage.sql.exec('DELETE FROM burst_queue WHERE id <= ?', maxId);
  }

  async getStatus(): Promise<DurableRepoStatus> {
    const deliveries = this.ctx.storage.sql.exec<{ c: number }>('SELECT COUNT(*) as c FROM deliveries').one();
    const pending = this.ctx.storage.sql.exec<{ c: number }>('SELECT COUNT(*) as c FROM burst_queue').one();
    const dlq = this.ctx.storage.sql.exec<{ c: number }>('SELECT COUNT(*) as c FROM dead_letters').one();
    const busEvents = this.ctx.storage.sql.exec<{ c: number }>('SELECT COUNT(*) as c FROM agent_bus_events').one();
    return {
      deliveryCount: deliveries.c,
      pendingBurstCount: pending.c,
      deadLetterCount: dlq.c,
      agentBusEventCount: busEvents.c,
      paused: this.#isPaused(),
    };
  }
}
