---
type: Reference
title: MCP Tools & CLI Reference
description: Complete reference for Northstar MCP server tools, subscribable resources, and Node 24 CLI commands.
status: stable
tags: [reference, mcp, cli, tools]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# MCP Tools & CLI Reference

All tools run via the zero-dependency strict TypeScript MCP stdio server (`node scripts/northstar.mts mcp`) or directly via the CLI (`node scripts/northstar.mts <command>`).

## MCP Tools (`northstar_*`)

| Tool | CLI Equivalent | Purpose |
| :--- | :--- | :--- |
| `northstar_status` | `status` | Inspect repo, Wiki/Discussions readiness, installed CLIs (`gh`, `claude`, `codex`, `agent-bus`), and North Star scorecard |
| `northstar_init` | `init` | Bootstrap all 15 standardized GitHub labels and canonical 6-page Wiki layout |
| `northstar_harvest` | `harvest` | Collect full Reality Dossier (Wiki, git commits, PRs, Releases, Issues/human pins, Milestones, Discussions, Projects v2) |
| `northstar_validate` | `validate --file <path>` | Execute Chain of Responsibility validation (schema, refs, acyclic DAG, critical path, secret hygiene) |
| `northstar_render` | `render --file <path>` | Deterministically compile `Roadmap.md` (Mermaid DAG + Quadrant + Scorecard), `Roadmap-Ideas.md`, `Roadmap-Log.md`, and `_Sidebar.md` |
| `northstar_merge` | *(MCP)* | EIP `ProposalAggregator` merging tri-agent Round 1/Round 2 proposals & votes while protecting `human_pin` |
| `northstar_step_upsert` | *(MCP)* | Pin, create, or update a single roadmap step and optionally sync immediately |
| `northstar_sync` | `sync --file <path>` | Publish across GitHub Wiki, Labels, Milestones, idempotent Issues, Discussions, and Projects v2 (`full-auto` default) |
| `northstar_swarm_statement` | `swarm-statement` | Emit customized Antigravity `/swarm` statement and Claude/Codex/Antigravity Round 1–2 prompts |
| `northstar_webhook_route` | `webhook-route --event <e> --file <p>` | Route incoming GitHub Webhooks through the EIP Content-Based Router |

## MCP Resources

- `northstar://templates/trajectory` — Starter `Trajectory.md` template
- `northstar://templates/swarm-statement` — Default `full-auto` hybrid `/swarm` statement
- `northstar://taxonomy/labels` — Standardized 15-label JSON catalog
- `northstar://architecture/webhook-rules` — Ordered EIP Webhook Router rule list

## Related Concepts

- [Northstar Overview](../getting-started/overview.md)
- [Event-Driven Webhook Router](../architecture/webhook-router.md)
- [Design Patterns & Strict TypeScript](../architecture/patterns.md)
