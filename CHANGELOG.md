# Changelog

All notable changes to `northstar` will be documented in this file.

## [0.1.0] - 2026-12-11

### Added
- Browser-native strict TypeScript core (`lib/core/*.mts`) built on Gang of Four and Enterprise Integration Patterns with zero runtime dependencies.
- Universal 6-file GitHub Wiki contract (`_Sidebar.md`, `Trajectory.md`, `Roadmap.md`, `Roadmap-Registry.md`, `Roadmap-Ideas.md`, `Roadmap-Log.md`) with Mermaid dependency DAGs, critical path highlighting, and Impact vs. Effort quadrants.
- Full-auto multi-surface GitHub sync across Wikis, standardized Labels, Milestones, idempotent Issues, Discussions (GraphQL + emoji reaction steering), and Projects v2.
- Event-driven EIP Webhook Processor & Content-Based Router (`lib/core/webhook-router.mts`) with Web Crypto HMAC-SHA256 verification (GitHub + `agent-bus` replay-skew protection), delivery deduplication, bot anti-loop filtering, burst coalescing, and Cloudflare Worker `fetch` adapter.
- Native `agent-bus` `SubprocessExtension` worker (`node scripts/northstar.mts extension`, `SubprocessProtocolVersion = 1`) integrating with `agent-bus`'s `ExtensionHost` without modifying `agent-bus` core.
- Zero-dependency strict TypeScript MCP stdio server (`10` `northstar_*` tools + `4` resources) and CLI (`scripts/northstar.mts`).
- Six cross-harness skills (`northstar`, `northstar-init`, `northstar-swarm`, `northstar-steer`, `northstar-webhooks`, `northstar-automation`).
- Interactive Atomic Design frontend workbench (`site/src/`) on `@ryanhelms/tokens`, `@ryanhelms/ui`, and `@ryanhelms/docs` with canonical OKF 0.2 documentation portal.
