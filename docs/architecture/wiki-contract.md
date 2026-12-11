---
type: Specification
title: Universal GitHub Wiki Contract
description: Standard top-level GitHub Wiki file structure shared identically by every Northstar-enabled repository.
status: stable
tags: [architecture, github-wiki, trajectory, roadmap]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Universal GitHub Wiki Contract

Every Northstar repository uses identical flat top-level filenames inside `<repo>.wiki.git` so `/wiki/Trajectory` and `/wiki/Roadmap` resolve predictably across your entire GitHub organization without subdirectory slug flattening issues.

## Canonical Wiki Pages

| File | URL Path | Owner | Purpose |
| :--- | :--- | :--- | :--- |
| `_Sidebar.md` | *(sidebar)* | Shared (`<!-- northstar:begin -->`) | Consistent navigation block preserving existing custom wiki links |
| `Trajectory.md` | `/wiki/Trajectory` | **Human** (Swarm read-only) | Ultimate Vision, North Stars (`NS-1..NS-N`), Non-Goals, Horizons, Decision Triggers |
| `Roadmap.md` | `/wiki/Roadmap` | **Swarm** (generated) | North Star Scorecard, Delta, Mermaid Dependency DAG, Quadrant Matrix, Step Cards, Risk Radar |
| `Roadmap-Registry.md` | `/wiki/Roadmap-Registry` | **Swarm** (SSOT) | Canonical fenced `yaml` catalog of every `rm-NNN` step |
| `Roadmap-Ideas.md` | `/wiki/Roadmap-Ideas` | **Swarm + Human** | Trigger-gated `maybe-later` / `moonshot` parking lot, tri-agent debates, Trajectory proposals |
| `Roadmap-Log.md` | `/wiki/Roadmap-Log` | **Swarm** (append-only) | Immutable dated ledger of every autonomous run |

## Uninitialized Wiki Safeguard

GitHub requires creating at least one page via the Web UI before `<repo>.wiki.git` accepts `git clone`. When `northstar_init` or `northstar_sync` encounters an uninitialized wiki, it stages every rendered file cleanly in a local staging folder and reports the one-click Wiki URL rather than failing opaquely.

## Related Concepts

- [Step Taxonomy & Labels](../reference/taxonomy.md)
- [Tri-Agent Swarm Protocol](tri-agent-swarm.md)
- [MCP Tools & CLI Reference](../reference/mcp-and-cli.md)
