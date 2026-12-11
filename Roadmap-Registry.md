# Roadmap Registry

> Machine-parseable Single Source of Truth (SSOT) managed by **Northstar**.
> Visual diagrams and step cards in [Roadmap](Roadmap) are generated deterministically from this registry.
> Steps with `human_pin: true` are never downgraded or overwritten by autonomous swarm runs.

```yaml
schema_version: 1
repo: ryanhelms/northstar
last_run_at: "2026-12-11T04:22:11.928Z"
last_analyzed_sha: null
autonomy_mode: full-auto
north_stars:
  - id: NS-1
    title: "Universal Cross-Repo Wiki & GitHub Compass"
    outcome: "Every repository exposes identical `/wiki/Trajectory`, `/wiki/Roadmap`, `/wiki/Roadmap-Registry`, `/wiki/Roadmap-Ideas`, and `/wiki/Roadmap-Log` pages synchronized idempotently with standardized Labels, Milestones, Issues, Discussions, and Projects v2."
  - id: NS-2
    title: High-Signal Tri-Agent Swarm Evolution
    outcome: "Antigravity, Claude Code, and Codex independently audit shipped code against `exit_criteria`, challenge assumptions, debate disagreements without groupthink, and preserve human pins and genuine splits cleanly."
  - id: NS-3
    title: Event-Driven Reactive Autonomy
    outcome: "GitHub Webhooks processed via a Cloudflare-Worker-native EIP Content-Based Router and `agent-bus` `SubprocessExtension` bridge kickstart fast-path Wiki syncs or agent swarms automatically with zero infinite loops and zero modification to `agent-bus` core."
steps: []
```
