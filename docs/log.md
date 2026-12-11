# Documentation Log

## 2026-12-11

- Added the production Cloudflare Webhook Router Worker (`worker/` with per-repo SQLite Durable Object `RepoRouterDO`, alarm-driven burst coalescing, fail-closed HMAC/allowlist admission, `/webhooks/agent-bus` endpoint, and `deploy-webhook-worker.yml`), added crash-safe disk-backed inbound spooling to `AgentBusSubprocessWorker`, corrected the `agent-bus` name-keyed `extensions` config schema, and recorded learnings from the first live tri-agent pilot swarm.
- Initialized canonical OKF 0.2 documentation bundle for `northstar` v0.1.0 covering the Universal GitHub Wiki Contract, Tri-Agent Swarm Protocol, Event-Driven EIP Webhook Router, GoF/EIP/Atomic Design strict TypeScript architecture, composable taxonomy, and MCP/CLI reference.
