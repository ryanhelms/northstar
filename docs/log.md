# Documentation Log

## 2026-12-11

- Shipped `northstar` v0.3.0 Single-Authority Branch-First Storage (`refs/heads/northstar-roadmap`) + Reconciled GitHub Wiki Projection (`lib/core/storage.mts`, `lib/runtime/git-ref-store.mts`, `lib/runtime/roadmap-storage.mts`), zero-working-tree Git plumbing with CAS push leases, automatic byte-for-byte import of human `/wiki/Trajectory` edits with `Northstar-Source` / `Northstar-Imported-Wiki` trailers, `northstar_reconcile` (11 MCP tools), dynamic branch-vs-Wiki `resolvePageUrl`, `gollum` first-page reconciliation webhook rule, and browser-assisted `northstar-init` workflow.
- Added the production Cloudflare Webhook Router Worker (`worker/` with per-repo SQLite Durable Object `RepoRouterDO`, alarm-driven burst coalescing, fail-closed HMAC/allowlist admission, `/webhooks/agent-bus` endpoint, and `deploy-webhook-worker.yml`), added crash-safe disk-backed inbound spooling to `AgentBusSubprocessWorker`, corrected the `agent-bus` name-keyed `extensions` config schema, and recorded learnings from the first live tri-agent pilot swarm.
- Initialized canonical OKF 0.2 documentation bundle for `northstar` v0.1.0 covering the Universal GitHub Wiki Contract, Tri-Agent Swarm Protocol, Event-Driven EIP Webhook Router, GoF/EIP/Atomic Design strict TypeScript architecture, composable taxonomy, and MCP/CLI reference.
