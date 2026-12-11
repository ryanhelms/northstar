# Living Roadmap — `ryanhelms/northstar`

> Generated deterministically by **Northstar v0.3.0** from [Trajectory](Trajectory) and [Roadmap-Registry](Roadmap-Registry).
> **Last run:** `2026-12-11T04:23:49.730Z` · **Analyzed SHA:** `63e0e8a` · **Autonomy:** `full-auto` · **Peers:** `hybrid (Antigravity + Claude + Codex)`

## North Star Scorecard

| North Star | Objective | Progress | Shipped / Total | Active | Blocked | Health |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **NS-1** | Universal Cross-Repo Wiki & GitHub Compass | **13%** | 1/8 | 1 | 1 | `On Track` |
| **NS-2** | High-Signal Tri-Agent Swarm Evolution | **20%** | 1/5 | 1 | 0 | `On Track` |
| **NS-3** | Event-Driven Reactive Autonomy | **60%** | 3/5 | 0 | 1 | `Blocked` |

## Summary & Delta Since Last Run

- **Totals:** 12 steps — 3 shipped, 1 in-progress, 1 ready, 1 blocked, 4 proposed, 3 incubator/deferred, 1 human-pinned.
- **Critical Path:** `rm-002` → `rm-006` → `rm-008`
- **Ready / Unblocked Now:** `rm-007`

### Decisions Needed From Human (Tri-Agent Splits)

- **`rm-012` Optional PR-Reviewable Mirror of Trajectory.md for High-Governance Repos** — Claude: _ESCALATE_TO_HUMAN: Dual SSOT risks drift and breaks OKF loose-doc rules if placed at repo root._ | Codex: _ESCALATE_TO_HUMAN: Keep Wiki authoritative unless owner explicitly approves PR-gated Trajectory governance._ | Antigravity: _Worth deciding early before onboarding regulated or team repositories._

## Master Dependency Graph

Thick arrows (`==>`) trace the active **Critical Path**; solid arrows (`-->`) are hard prerequisites; dashed arrows (`-.->`) mark synergies. Click linked nodes to open their GitHub Issue.

```mermaid
flowchart LR
    classDef northStar fill:#FEF3C7,stroke:#D97706,stroke-width:3px,color:#78350F
    classDef shipped fill:#DCFCE7,stroke:#16A34A,stroke-width:2px,color:#14532D
    classDef inProgress fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef ready fill:#E0F2FE,stroke:#0284C7,stroke-width:2px,color:#0C4A6E
    classDef blocked fill:#FEE2E2,stroke:#DC2626,stroke-width:2px,color:#7F1D1D
    classDef proposed fill:#F1F5F9,stroke:#64748B,stroke-width:1.5px,color:#1E293B
    classDef maybeLater fill:#F3E8FF,stroke:#9333EA,stroke-dasharray: 5 5,color:#581C87
    classDef moonshot fill:#FFEDD5,stroke:#EA580C,stroke-dasharray: 4 4,color:#7C2D12

    subgraph H_NOW["Horizon: Now"]
        rm_001["rm-001: v0.1.0 Browser-Native Strict TS Core, MCP/CLI… (shipped)"]:::shipped
        rm_002["rm-002: Resumable Wiki Init & Live Dogfooding on ryan… (in-progress)"]:::inProgress
        rm_003(["rm-003: Deploy Production Cloudflare Webhook Router W… (shipped)"]):::shipped
        rm_004["rm-004: Register SHA-256-Pinned northstar-bridge in L… (shipped)"]:::shipped
        rm_005["rm-005: Weekly Antigravity Scheduled Swarms & Anti-Gr… (ready)"]:::ready
    end

    subgraph H_NEXT["Horizon: Next"]
        rm_006["rm-006: Harden GitHub Projects v2 Custom-Field Sync &… (proposed)"]:::proposed
        rm_007["rm-007: Verified-Transition Unblocked-Issue Notificat… (blocked)"]:::blocked
        rm_008["rm-008: Onboard Sibling Plugins agent-bus, rulebook,… (proposed)"]:::proposed
        rm_010["rm-010: Shift-Left PR Trajectory Compass Comment Acti… (proposed)"]:::proposed
    end

    subgraph H_LATER["Horizon: Later"]
        rm_009["rm-009: Cross-Repo Portfolio Meta-Roadmap & Trigger M… (parked)"]:::maybeLater
        rm_012["rm-012: Optional PR-Reviewable Mirror of Trajectory.m… (proposed)"]:::maybeLater
    end

    subgraph NORTH_STARS["North Star Objectives"]
        NS_1(["NS-1: Universal Cross-Repo Wiki & GitHub Comp… (13%)"]):::northStar
        NS_2(["NS-2: High-Signal Tri-Agent Swarm Evolution (20%)"]):::northStar
        NS_3(["NS-3: Event-Driven Reactive Autonomy (60%)"]):::northStar
    end

    rm_001 -.-> rm_002
    rm_001 -.-> rm_003
    rm_001 -.-> rm_004
    rm_001 --> rm_002
    rm_002 -.-> rm_005
    rm_002 -.-> rm_006
    rm_001 --> rm_003
    rm_003 -.-> rm_004
    rm_003 -.-> rm_007
    rm_001 --> rm_004
    rm_004 -.-> rm_005
    rm_002 --> rm_005
    rm_002 ==> rm_006
    rm_006 -.-> rm_008
    rm_003 --> rm_007
    rm_004 --> rm_007
    rm_007 -.-> rm_010
    rm_002 --> rm_008
    rm_006 ==> rm_008
    rm_008 -.-> rm_009
    rm_008 --> rm_009
    rm_002 --> rm_010
    rm_002 --> rm_012
    rm_003 -.-> NS_3
    rm_005 -.-> NS_2
    rm_007 -.-> NS_1
    rm_007 -.-> NS_3
    rm_010 -.-> NS_1
    rm_010 -.-> NS_2
    click rm_001 "https://github.com/ryanhelms/northstar/issues/6" "Open Issue #6"
    click rm_002 "https://github.com/ryanhelms/northstar/issues/7" "Open Issue #7"
    click rm_003 "https://github.com/ryanhelms/northstar/issues/8" "Open Issue #8"
    click rm_004 "https://github.com/ryanhelms/northstar/issues/9" "Open Issue #9"
    click rm_005 "https://github.com/ryanhelms/northstar/issues/10" "Open Issue #10"
    click rm_006 "https://github.com/ryanhelms/northstar/issues/11" "Open Issue #11"
    click rm_007 "https://github.com/ryanhelms/northstar/issues/12" "Open Issue #12"
    click rm_008 "https://github.com/ryanhelms/northstar/issues/13" "Open Issue #13"
    click rm_010 "https://github.com/ryanhelms/northstar/issues/15" "Open Issue #15"
```

## Impact vs. Effort Matrix

```mermaid
quadrantChart
    title Impact vs Effort Matrix (Active & Deferred Steps)
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 North Star Bets
    quadrant-2 Quick Wins
    quadrant-3 Fill-Ins / Maybe Later
    quadrant-4 Reconsider / Break Down
    "rm-002 Resumable Wiki Init…": [0.3, 0.63]
    "rm-005 Weekly Antigravity S…": [0.3, 0.63]
    "rm-006 Harden GitHub Projec…": [0.7, 0.63]
    "rm-007 Verified-Transition…": [0.5, 0.38]
    "rm-008 Onboard Sibling Plug…": [0.5, 0.63]
    "rm-009 Cross-Repo Portfolio…": [0.7, 0.88]
    "rm-010 Shift-Left PR Trajec…": [0.5, 0.63]
    "rm-011 Counterfactual Traje…": [0.9, 0.88]
    "rm-012 Optional PR-Reviewab…": [0.5, 0.38]
```

## Roadmap Catalog by Horizon

### Horizon: Now (Active Focus)

| ID | Step | Tier | Status | Effort / Impact | Risk | Depends On | GitHub | Pin |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `rm-001` | **v0.1.0 Browser-Native Strict TS Core, MCP/CLI & Atomic Design Site** | `! critical` | `✓ shipped` | `L` / `Transformative` | `Low` | — | [#6](https://github.com/ryanhelms/northstar/issues/6) · Milestone: `v0.1: Foundation` | 📌 |
| `rm-002` | **Resumable Wiki Init & Live Dogfooding on ryanhelms/northstar** | `! critical` | `▶ in-progress` | `S` / `High` | `Low` | `rm-001` | [#7](https://github.com/ryanhelms/northstar/issues/7) · Milestone: `v0.2: Live Autonomy` | — |
| `rm-003` | **Deploy Production Cloudflare Webhook Router Worker with Durable Objects** | `★ north-star` | `✓ shipped` | `L` / `Transformative` | `High` | `rm-001` | [#8](https://github.com/ryanhelms/northstar/issues/8) · [PR #18](https://github.com/ryanhelms/northstar/pull/18) · Milestone: `v0.2: Live Autonomy` | — |
| `rm-004` | **Register SHA-256-Pinned northstar-bridge in Local agent-bus ExtensionHost** | `! critical` | `✓ shipped` | `M` / `High` | `Medium` | `rm-001` | [#9](https://github.com/ryanhelms/northstar/issues/9) · Milestone: `v0.2: Live Autonomy` | — |
| `rm-005` | **Weekly Antigravity Scheduled Swarms & Anti-Groupthink Calibration** | `▲ very-important` | `◎ ready` | `S` / `High` | `Low` | `rm-002` | [#10](https://github.com/ryanhelms/northstar/issues/10) · Milestone: `v0.2: Live Autonomy` | — |

<details>
<summary><strong><code>rm-001</code> — v0.1.0 Browser-Native Strict TS Core, MCP/CLI & Atomic Design Site</strong> (critical · shipped · consensus: <code>unanimous</code>)</summary>

Zero-dependency browser-native lib/core/*.mts (DAG, GoF/EIP orchestration, webhook router library), Node 24 runtime adapters, 10-tool MCP server, 6 skills, SubprocessProtocolVersion=1 worker, OKF 0.2 docs, and live northstar.helms.ai site.

- **North Star Alignment (NS-1, NS-2, NS-3):** Establishes the verified v0.1.0 shipped baseline published to ryanhelms/marketplace#40 and northstar.helms.ai.
- **Confidence:** `High` · **Risk:** `Low` — 19 backend tests and 18 frontend specs pass; expand edge-case coverage as runtime features ship.
- **Tags:** `foundation`, `typescript`, `gof`, `eip`, `atomic-design`
- **Synergizes With:** `rm-002`, `rm-003`, `rm-004`
- **Exit Criteria:**
  - [x] lib/core/*.mts has zero node:* imports and passes strict tsc --noEmit
  - [x] npm test (19 tests), site:test (18 specs + build), and claude plugin validate --strict pass
  - [x] Published to ryanhelms/marketplace#40 and live on https://northstar.helms.ai
- **Shipped Evidence:** commit 04f8a01; ryanhelms/marketplace#40; https://northstar.helms.ai/version.json
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Baseline matches 04f8a01; note test breadth so future audits stay rigorous.
  - **Codex (Auditor):** Verified 19 tests, typecheck, rulebook sync, and static-site deploy validation pass at 04f8a01.
  - **Antigravity (Explorer):** Browser-native core shared seamlessly between Node 24 CLI/MCP and northstar.helms.ai.

</details>

<details>
<summary><strong><code>rm-002</code> — Resumable Wiki Init & Live Dogfooding on ryanhelms/northstar</strong> (critical · in-progress · consensus: <code>unanimous</code>)</summary>

Distinguish disabled wiki, missing first page, and auth/clone errors in CLI/MCP, preserve human-owned Trajectory byte-for-byte, and verify a zero-diff second sync on ryanhelms/northstar.

- **North Star Alignment (NS-1):** NS-1 cannot be credible for sibling repos until Northstar's own repo passes a resumable, idempotent zero-diff second sync.
- **Confidence:** `High` · **Risk:** `Low` — GitHub requires a 1-time Web UI first page before .wiki.git accepts git clone.
- **Tags:** `dogfood`, `wiki`, `onboarding`, `idempotency`
- **Synergizes With:** `rm-005`, `rm-006`
- **Exit Criteria:**
  - [ ] CLI and MCP distinguish published, previewed, staged, and failed wiki outcomes cleanly
  - [ ] All 6 canonical wiki pages live on ryanhelms/northstar with Trajectory.md preserved
  - [ ] A second consecutive northstar_sync on an unchanged registry produces zero wiki or GitHub mutations
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Separating disabled, uninitialized, and auth errors with a zero-diff second sync is the exact right gate.
  - **Codex (Auditor):** Require actionable recovery and byte-for-byte preservation of Trajectory and human pins.
  - **Antigravity (Explorer):** Unblocks weekly scheduled dogfooding and sibling repository onboarding.

</details>

<details>
<summary><strong><code>rm-003</code> — Deploy Production Cloudflare Webhook Router Worker with Durable Objects</strong> (north-star · shipped · consensus: <code>unanimous</code>)</summary>

Build and deploy a dedicated Cloudflare Worker (worker/) hosting createWebhookFetchHandler backed by per-repo Durable Objects for durable IdempotencyLedger, alarm-driven WebhookBurstAggregator coalescing, fail-closed HMAC-SHA256 secret enforcement, explicit repo allowlist, and GitHub repository_dispatch / agent-bus fan-out.

- **North Star Alignment (NS-3):** v0.1.0 ships the routing library in memory only; Durable Objects make NS-3 edge deduplication, coalescing, and failover genuinely durable across Cloudflare isolates.
- **Confidence:** `High` · **Risk:** `High` — Must fail closed when signing secret is absent and persist accepted deliveries before returning HTTP 202.
- **Tags:** `cloudflare-workers`, `durable-objects`, `webhooks`, `eip`
- **Synergizes With:** `rm-004`, `rm-007`
- **Exit Criteria:**
  - [x] Dedicated worker/ wrangler.jsonc (no hardcoded account_id) deploys cleanly via CI with per-repo Durable Object storage
  - [x] Missing secret, invalid X-Hub-Signature-256, or unapproved repo fails closed (401/403) with zero dispatches
  - [x] Deliveries persist before 202 ack; burst of 5+ events coalesces into one alarm-driven flush with zero duplicate effects
  - [x] Root package.json stays zero-dependency and lib/core/*.mts stays 100% browser-native
- **Shipped Evidence:** ryanhelms/northstar#18; ryanhelms/northstar#19; https://northstar-webhook.killacoda.workers.dev/health
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Deploy Worker + DO core first without blocking on the separate agent-bus WebhookExtension endpoint.
  - **Codex (Auditor):** Persist accepted deliveries before ack and prove alarm retries coalesce safely.
  - **Antigravity (Explorer):** Resolves isolate eviction and enables clean cloud failover via repository_dispatch.

</details>

<details>
<summary><strong><code>rm-004</code> — Register SHA-256-Pinned northstar-bridge in Local agent-bus ExtensionHost</strong> (critical · shipped · consensus: <code>unanimous</code>)</summary>

Wire scripts/northstar.mts extension with recoverable disk-backed inbound spooling and register it in local agent-bus config using the name-keyed extensions map, verified SHA-256 pinning, strict room/marker scoping, and live agent-bus extension health verification without modifying agent-bus core.

- **North Star Alignment (NS-3):** Closes the live NS-3 bridge into local Antigravity, Claude Code, and Codex sessions via agent-bus's native SubprocessProtocolVersion=1 host.
- **Confidence:** `High` · **Risk:** `Medium` — Verify bot-actor/managed-marker identity to prevent self-triggered loops and persist queued inbound items across restarts.
- **Tags:** `agent-bus`, `subprocess-extension`, `sha256`, `nats`
- **Synergizes With:** `rm-003`, `rm-005`
- **Exit Criteria:**
  - [x] Local agent-bus config registers northstar-bridge as a name-keyed subprocess extension with verified sha256 pin and room/marker filters
  - [x] agent-bus extension health reports northstar-bridge healthy via real initialize/health/shutdown handshake
  - [x] Inbound spool survives restart/nack without dropping items or emitting duplicate room posts; zero edits to agent-bus core
- **Shipped Evidence:** https://github.com/ryanhelms/northstar/releases/tag/v0.2.0; ryanhelms/agent-bus#45; agent-bus extension health northstar-bridge -> ok:true (durable_spool:true)
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Ensure the bridge's GitHub write identity matches the anti-loop filter to avoid webhook loops.
  - **Codex (Auditor):** Use agent-bus's name-keyed map + sha256 pin and prove recoverable delivery through the real host.
  - **Antigravity (Explorer):** Wire live callbacks and spool persistence into scripts/northstar.mts extension.

</details>

<details>
<summary><strong><code>rm-005</code> — Weekly Antigravity Scheduled Swarms & Anti-Groupthink Calibration</strong> (very-important · ready · consensus: <code>unanimous</code>)</summary>

Activate a recurring weekly Antigravity scheduled automation for ryanhelms/northstar requiring 3 attributable peer reviews (Antigravity, Claude Code, Codex) plus browser-native SwarmCalibrationAnalyzer telemetry tracking dissent rate, human_pin overrides, and rotating Round 2 Devil's Advocate nudges.

- **North Star Alignment (NS-2):** Turns NS-2 from a one-off pilot into a self-calibrating weekly ritual that detects groupthink and drift automatically.
- **Confidence:** `High` · **Risk:** `Low` — Use --ignore-user-config on headless Codex so user hooks cannot stall unattended runs.
- **Tags:** `automation`, `antigravity`, `swarm`, `calibration`
- **Synergizes With:** `rm-004`
- **Exit Criteria:**
  - [ ] Scheduled Antigravity sidecar runs weekly with verified least-privilege access_grants
  - [ ] Each run logs 3 attributable peer critiques, preserves human pins, and never writes Trajectory.md
  - [ ] SwarmCalibrationAnalyzer reports dissent rate and injects rotating Devil's Advocate if unanimity exceeds 85% across 3 runs
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Dissent-rate telemetry is the cheapest reliable anti-groupthink signal.
  - **Codex (Auditor):** Require three attributable reviews and surface incomplete runs visibly in Roadmap-Log.
  - **Antigravity (Explorer):** Bake --ignore-user-config for Codex CLI into swarm prompts for reliable unattended execution.

</details>

### Horizon: Next

| ID | Step | Tier | Status | Effort / Impact | Risk | Depends On | GitHub | Pin |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `rm-006` | **Harden GitHub Projects v2 Custom-Field Sync & Same-Run Attachment** | `▲ very-important` | `◇ proposed` | `L` / `High` | `Medium` | `rm-002` | [#11](https://github.com/ryanhelms/northstar/issues/11) · Milestone: `v0.3: Ecosystem Scale` | — |
| `rm-007` | **Verified-Transition Unblocked-Issue Notifications (20-Event Gate)** | `▲ very-important` | `✕ blocked` | `M` / `Medium` | `Medium` | `rm-003`, `rm-004` | [#12](https://github.com/ryanhelms/northstar/issues/12) · Milestone: `v0.3: Ecosystem Scale` | — |
| `rm-008` | **Onboard Sibling Plugins (agent-bus, rulebook, plugin-forge) to Northstar** | `▲ very-important` | `◇ proposed` | `M` / `High` | `Low` | `rm-002`, `rm-006` | [#13](https://github.com/ryanhelms/northstar/issues/13) · Milestone: `v0.3: Ecosystem Scale` | — |
| `rm-010` | **Shift-Left PR Trajectory Compass Comment Action** | `▲ very-important` | `◇ proposed` | `M` / `High` | `Low` | `rm-002` | [#15](https://github.com/ryanhelms/northstar/issues/15) · Milestone: `v0.3: Ecosystem Scale` | — |

<details>
<summary><strong><code>rm-006</code> — Harden GitHub Projects v2 Custom-Field Sync & Same-Run Attachment</strong> (very-important · proposed · consensus: <code>unanimous</code>)</summary>

Extend GitHub sync to attach newly created issues in the same run and idempotently reconcile Projects v2 custom fields (Tier, Horizon, Effort, Step ID) via GraphQL with read-before-write diffing and option-by-name resolution.

- **North Star Alignment (NS-1):** Moves Projects v2 from list/add-only to full two-way roadmap timeline fidelity without building a competing tracker UI.
- **Confidence:** `High` · **Risk:** `Medium` — Requires GitHub project token scope; resolve single-select option IDs by name to survive renames.
- **Tags:** `projects-v2`, `graphql`, `github-steering`
- **Synergizes With:** `rm-008`
- **Exit Criteria:**
  - [ ] Newly created roadmap issues attach to the configured Project v2 in the same sync run
  - [ ] Tier, Horizon, Effort, and Step ID fields reconcile via read-before-write diff with zero writes on unchanged reruns
  - [ ] Partial failures report per-field outcomes and converge idempotently on retry
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Resolve option IDs by name so reruns remain idempotent across option renames.
  - **Codex (Auditor):** Prove field sync with a readback check and a zero-write rerun.
  - **Antigravity (Explorer):** Completes all four GitHub surfaces in full-auto mode.

</details>

<details>
<summary><strong><code>rm-007</code> — Verified-Transition Unblocked-Issue Notifications (20-Event Gate)</strong> (very-important · blocked · consensus: <code>unanimous</code>)</summary>

Once the production Cloudflare Webhook Worker processes 20+ real GitHub events cleanly, automatically post exactly one managed comment on downstream tracked issues whose final upstream dependency is verified shipped.

- **North Star Alignment (NS-1, NS-3):** Follows the Trajectory decision trigger and turns dependency completion into actionable GitHub Issue momentum without spam or loops.
- **Confidence:** `High` · **Risk:** `Medium` — Key strictly to verified shipped transitions (not raw issue closure) and tag comments with <!-- northstar:managed -->.
- **Tags:** `github-issues`, `dependencies`, `fast-path`, `anti-loop`
- **Synergizes With:** `rm-010`
- **Revisit Trigger:** When Cloudflare Webhook Worker processes >= 20 real GitHub events cleanly
- **Exit Criteria:**
  - [ ] At least 20 real GitHub webhook deliveries processed cleanly with zero duplicate actions or loops
  - [ ] Verified shipped transition posts exactly one managed comment per newly unblocked downstream issue
  - [ ] Replaying the delivery produces zero additional comments
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Keep gated on 20+ clean Worker events as specified in Trajectory.md.
  - **Codex (Auditor):** Key notifications to verified DAG transitions rather than raw issue close events.
  - **Antigravity (Explorer):** Split from PR Trajectory Compass so neither delays the other.

</details>

<details>
<summary><strong><code>rm-008</code> — Onboard Sibling Plugins (agent-bus, rulebook, plugin-forge) to Northstar</strong> (very-important · proposed · consensus: <code>unanimous</code>)</summary>

Initialize canonical /wiki/Trajectory, /wiki/Roadmap, and standardized labels across agent-bus, rulebook, and plugin-forge and add advisory Rulebook (.rules/) Non-Goal parity checks during harvest.

- **North Star Alignment (NS-1, NS-2):** Delivers the Trajectory's Next-horizon rollout and unlocks the >= 3 repositories decision trigger for portfolio aggregation.
- **Confidence:** `High` · **Risk:** `Low` — Keep .rules/ Non-Goal contradiction checks advisory so repos without rulebook work identically.
- **Tags:** `onboarding`, `ecosystem`, `rulebook`
- **Synergizes With:** `rm-009`
- **Exit Criteria:**
  - [ ] agent-bus, rulebook, and plugin-forge pass northstar_validate on live GitHub Wikis
  - [ ] northstar_harvest reports advisory Non-Goal contradictions against .rules/ when present
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Split sibling onboarding into Next while keeping portfolio aggregation gated in Later.
  - **Codex (Auditor):** Keep the Rulebook check advisory and apply the 3-repo gate strictly to portfolio aggregation.
  - **Antigravity (Explorer):** Directly unlocks the >= 3 repos Decision Trigger.

</details>

<details>
<summary><strong><code>rm-010</code> — Shift-Left PR Trajectory Compass Comment Action</strong> (very-important · proposed · consensus: <code>unanimous</code>)</summary>

Ship a zero-dependency reusable GitHub Action running lib/core/*.mts on open PRs to upsert one idempotent <!-- northstar:managed --> comment mapping PRs to NS-* objectives, exit_criteria, and downstream steps unblocked on merge.

- **North Star Alignment (NS-1, NS-2):** Brings Northstar guidance directly into PR review independently of the 20-event Worker webhook gate.
- **Confidence:** `High` · **Risk:** `Low` — Keep strictly single-comment idempotent and opt-in for untracked PRs to avoid noise.
- **Tags:** `github-actions`, `dx`, `shift-left`, `steering-ux`
- **Synergizes With:** `rm-007`
- **Exit Criteria:**
  - [ ] Reusable zero-dependency workflow parses rm-NNN refs and upserts one <!-- northstar:managed --> comment
  - [ ] Verified ignored by WebhookProcessor anti-loop filter
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Separating from rm-007 lets PR guidance ship without waiting on the 20-event Worker gate.
  - **Codex (Auditor):** Track independently with explicit noise and anti-loop verification.
  - **Antigravity (Explorer):** High-leverage steering UX right where engineering trade-offs happen.

</details>

### Horizon: Later

| ID | Step | Tier | Status | Effort / Impact | Risk | Depends On | GitHub | Pin |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `rm-009` | **Cross-Repo Portfolio Meta-Roadmap & Trigger Mesh** | `◌ maybe-later` | `⏸ parked` | `L` / `Transformative` | `Medium` | `rm-008` | [Disc #14](https://github.com/ryanhelms/northstar/discussions/14) | — |
| `rm-012` | **Optional PR-Reviewable Mirror of Trajectory.md for High-Governance Repos** | `◌ maybe-later` | `◇ proposed` | `M` / `Medium` | `Medium` | `rm-002` | [Disc #17](https://github.com/ryanhelms/northstar/discussions/17) | — |

<details>
<summary><strong><code>rm-009</code> — Cross-Repo Portfolio Meta-Roadmap & Trigger Mesh</strong> (maybe-later · parked · consensus: <code>unanimous</code>)</summary>

Extend PortfolioComposite into OrgPortfolioComposite across >= 3 Northstar repositories, rendering a unified read-only cross-repo Mermaid DAG (owner/repo#rm-NNN namespace) and resurfacing sibling triggers over agent-bus on upstream releases.

- **North Star Alignment (NS-1, NS-3):** Compounds the universal wiki contract into an org-wide strategic radar once >= 3 repos adopt Northstar.
- **Confidence:** `Medium` · **Risk:** `Medium` — Namespace cross-repo IDs (owner/repo#rm-NNN) without breaking frozen schema_version 1.
- **Tags:** `portfolio`, `composite`, `cross-repo`, `agent-bus`
- **Synergizes With:** `rm-004`
- **Revisit Trigger:** When >= 3 repositories run Northstar wikis
- **Exit Criteria:**
  - [ ] OrgPortfolioComposite aggregates >= 3 live /wiki/Roadmap-Registry repos with zero schema_version 1 changes
  - [ ] Renders unified cross-repo Mermaid DAG and scorecard digest
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Define owner/repo#rm-NNN namespace cleanly without changing schema_version 1.
  - **Codex (Auditor):** Keep deferred strictly until the >= 3 repository gate is satisfied.
  - **Antigravity (Explorer):** Aligns site/src/state/roadmapExplorerFacade.ts with Trajectory's >= 3 repo trigger.

</details>

<details>
<summary><strong><code>rm-012</code> — Optional PR-Reviewable Mirror of Trajectory.md for High-Governance Repos</strong> (maybe-later · proposed · consensus: <code>split-needs-human</code>)</summary>

Evaluate whether Northstar should optionally support a PR-reviewable copy of Trajectory.md (inside OKF docs/ or a dedicated branch) synced to /wiki/Trajectory for teams wanting branch-protected PR reviews on North Star changes.

- **North Star Alignment (NS-1):** GitHub Wikis lack PR reviews and branch protection, yet maintaining a second copy creates a dual-SSOT risk and must respect OKF 0.2 loose-doc rules.
- **Confidence:** `Medium` · **Risk:** `Medium` — Dual source of truth can drift; placing loose root markdown violates OKF 0.2 hygiene.
- **Tags:** `governance`, `wiki`, `rfc`
- **Revisit Trigger:** When an enterprise or high-governance repo requires branch-protected PR approval for Trajectory edits
- **Exit Criteria:**
  - [ ] Human owner decides whether Wiki remains sole SSOT or an opt-in OKF-compliant mirror is approved
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** ESCALATE_TO_HUMAN: Dual SSOT risks drift and breaks OKF loose-doc rules if placed at repo root.
  - **Codex (Auditor):** ESCALATE_TO_HUMAN: Keep Wiki authoritative unless owner explicitly approves PR-gated Trajectory governance.
  - **Antigravity (Explorer):** Worth deciding early before onboarding regulated or team repositories.

</details>

### Horizon: Someday / Incubator

| ID | Step | Tier | Status | Effort / Impact | Risk | Depends On | GitHub | Pin |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `rm-011` | **Counterfactual Trajectory Branching & Memento Scenario Wargaming** | `✦ moonshot` | `💡 idea` | `XL` / `Transformative` | `High` | `rm-005` | [Disc #16](https://github.com/ryanhelms/northstar/discussions/16) | — |

<details>
<summary><strong><code>rm-011</code> — Counterfactual Trajectory Branching & Memento Scenario Wargaming</strong> (moonshot · idea · consensus: <code>majority</code>)</summary>

Extend RegistryHistoryCaretaker into a branching Memento Scenario Tree so Claude, Codex, and Antigravity can wargame competing Horizon-2 strategic paths read-only on northstar.helms.ai and export chosen branches to GitHub Discussion RFCs.

- **North Star Alignment (NS-2):** Natural moonshot culmination of GoF Memento and browser-native RoadmapCoreFacade for high-stakes multi-quarter forks.
- **Confidence:** `Low` · **Risk:** `High` — Keep scenario drafts isolated from live Registry and Trajectory until human reviews the Discussion RFC.
- **Tags:** `moonshot`, `memento`, `simulation`, `workbench`
- **Synergizes With:** `rm-009`
- **Revisit Trigger:** After >= 10 calibrated tri-agent swarm runs complete across >= 2 repos
- **Exit Criteria:**
  - [ ] Branching Memento diff reports critical-path, effort, and risk deltas across 2-3 scenarios
  - [ ] Workbench displays read-only side-by-side comparison and exports RFC to GitHub Discussions
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** Appropriate Later/Moonshot bet gated by 10+ calibrated runs.
  - **Codex (Auditor):** Keep strictly isolated from live Registry until human approves the Discussion RFC.
  - **Antigravity (Explorer):** Showcases browser-native GoF Memento architecture without competing with GitHub Issues.

</details>

## Risk & Blocker Radar

### Blocked Steps

- `rm-005` **Weekly Antigravity Scheduled Swarms & Anti-Groupthink Calibration** — waiting on `rm-002`
- `rm-006` **Harden GitHub Projects v2 Custom-Field Sync & Same-Run Attachment** — waiting on `rm-002`
- `rm-007` **Verified-Transition Unblocked-Issue Notifications (20-Event Gate)** — external / human decision
- `rm-008` **Onboard Sibling Plugins (agent-bus, rulebook, plugin-forge) to Northstar** — waiting on `rm-002`, `rm-006`
- `rm-009` **Cross-Repo Portfolio Meta-Roadmap & Trigger Mesh** — waiting on `rm-008`
- `rm-010` **Shift-Left PR Trajectory Compass Comment Action** — waiting on `rm-002`
- `rm-011` **Counterfactual Trajectory Branching & Memento Scenario Wargaming** — waiting on `rm-005`
- `rm-012` **Optional PR-Reviewable Mirror of Trajectory.md for High-Governance Repos** — waiting on `rm-002`

### High-Risk Steps

- `rm-011` **Counterfactual Trajectory Branching & Memento Scenario Wargaming** — Keep scenario drafts isolated from live Registry and Trajectory until human reviews the Discussion RFC.
