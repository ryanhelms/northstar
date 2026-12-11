# Repository Trajectory — `ryanhelms/northstar`

> **Human-owned North Star document.** Autonomous Northstar swarms read this page as their supreme compass and never overwrite it silently. Swarms may propose trajectory edits via [Idea Bank & Debates](Roadmap-Ideas) or GitHub Discussions.

## Ultimate Vision

Make `northstar` the canonical, zero-drift autonomous engineering compass across every repository in `ryanhelms` — combining human-authored GitHub Wiki Trajectories with tri-agent (Antigravity, Claude Code, Codex) synthesis, deterministic Mermaid dependency DAGs, two-way GitHub steering (Wiki, Issues, Discussions, Milestones, Projects v2), and reactive event-driven Cloudflare Worker webhook routing bridged cleanly into `agent-bus`.

## North Star Objectives (Prime Directives)

- **NS-1 — Universal Cross-Repo Wiki & GitHub Compass:** Every repository exposes identical `/wiki/Trajectory`, `/wiki/Roadmap`, `/wiki/Roadmap-Registry`, `/wiki/Roadmap-Ideas`, and `/wiki/Roadmap-Log` pages synchronized idempotently with standardized Labels, Milestones, Issues, Discussions, and Projects v2.
- **NS-2 — High-Signal Tri-Agent Swarm Evolution:** Antigravity, Claude Code, and Codex independently audit shipped code against `exit_criteria`, challenge assumptions, debate disagreements without groupthink, and preserve human pins and genuine splits cleanly.
- **NS-3 — Event-Driven Reactive Autonomy:** GitHub Webhooks processed via a Cloudflare-Worker-native EIP Content-Based Router and `agent-bus` `SubprocessExtension` bridge kickstart fast-path Wiki syncs or agent swarms automatically with zero infinite loops and zero modification to `agent-bus` core.

## Non-Goals & Guardrails (Explicitly Out of Scope)

- Do NOT modify `agent-bus` core to add roadmap/GitHub logic — attach strictly via `agent-bus`'s `SubprocessExtension` / `WebhookExtension` framework.
- Do NOT introduce runtime dependencies into root `package.json`; keep `lib/core/*.mts` 100% browser-native strict TypeScript with zero `node:*` imports.
- Do NOT silently overwrite `Trajectory.md` or downgrade `human_pin: true` steps.
- Do NOT turn Northstar into a bespoke task-tracker UI that competes with GitHub Issues/Projects v2.

## Target Horizons

- **Now (0–4 weeks):** Dogfood Northstar live on `ryanhelms/northstar`, ship the production Cloudflare Webhook Router Worker, wire `northstar-bridge` into local `agent-bus`, and establish recurring weekly Antigravity scheduled runs.
- **Next (1–3 months):** Harden Projects v2 custom-field syncing (`Tier`, `Horizon`, `Effort`, `Step ID`), add automated PR/Issue unblocked-dependency comments, and onboard sibling plugins (`agent-bus`, `rulebook`, `plugin-forge`).
- **Later (3–12 months):** Portfolio-level multi-repo meta-roadmap aggregation across all repositories sharing `/wiki/Trajectory`, plus counterfactual strategy branching.

## Decision Triggers (When to Pivot or Resurface Deferred Bets)

- When >= 3 repositories run Northstar wikis -> promote portfolio cross-repo meta-roadmap aggregation to `very-important`.
- When Cloudflare Webhook Worker processes 20+ real GitHub events cleanly -> expand fast-path sync to auto-comment on newly unblocked downstream issues.

## Steering Notes for the Swarm

- **Brainstorming appetite:** `balanced` (`conservative` | `balanced` | `ambitious`)
- **Areas where bold brainstorming is welcome:** GitHub-native steering UX, Projects v2 custom fields, Cloudflare Durable Object burst coalescing, tri-agent debate quality, and multi-repo portfolio insights.
- **Areas currently frozen:** Breaking changes to `Roadmap-Registry.md` schema_version 1 or `SubprocessProtocolVersion = 1`.
