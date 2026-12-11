---
type: Architecture
title: Event-Driven Webhook Router
description: Browser-native and Cloudflare-Worker-native Enterprise Integration Patterns Webhook Processor that routes GitHub events to fast-path sync, agent-bus rooms, and tri-agent swarms.
status: stable
tags: [architecture, webhooks, eip, cloudflare-workers, automation]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Event-Driven Webhook Router

`lib/core/webhook-router.mts` extends Northstar from on-demand and scheduled runs to a **reactive, event-driven architecture** deployable directly on Cloudflare Workers (`createWebhookFetchHandler`) using only Web Standard `Request`, `Response`, and `crypto.subtle`.

## Admission & Routing Pipeline

1. **HMAC-SHA256 Gate:** Constant-time Web Crypto verification of `X-Hub-Signature-256`; fails closed (`401`) and logs to `DeadLetterChannel`.
2. **Idempotent Receiver:** `IdempotencyLedger` deduplicates GitHub retries by `X-GitHub-Delivery`.
3. **Anti-Loop Message Filter:** Drops bot actors (`type: "Bot"`, `*[bot]`) and comments containing `<!-- northstar:managed -->` to guarantee zero feedback loops.
4. **Content-Based Router → Recipient List Dispatches:**
   - `gollum` (`Trajectory.md` edited) → `agent-bus-room` + `tri-agent-swarm` + `antigravity-wakeup`.
   - `issues` (`labeled`/`unlabeled` with `tier:*`/`horizon:*`/`status:*`) → `github-fast-path-sync` (sub-second `human_pin` + DAG re-render without LLM wait) + `agent-bus-room`.
   - `issues` (`closed`) → `codex-reality-auditor` (verify `exit_criteria`) + `github-fast-path-sync` (notify unblocked downstream steps).
   - `issue_comment` / `discussion_comment` (`@northstar ...`) → fast-path promote, targeted `codex-reality-auditor`, or full `tri-agent-swarm`.
   - `release` (`published`) → post-release `tri-agent-swarm` + `agent-bus-room` + `antigravity-wakeup`.
   - `pull_request` (`closed` + `merged`) → `debounce-aggregator` (`WebhookBurstAggregator`) + `github-repository-dispatch` fallback.
   - `discussion` / `discussion_comment` on tracked `rm-NNN` threads → `claude-strategist`.

## Related Concepts

- [Tri-Agent Swarm Protocol](tri-agent-swarm.md)
- [Design Patterns & Strict TypeScript](patterns.md)
- [MCP Tools & CLI Reference](../reference/mcp-and-cli.md)
