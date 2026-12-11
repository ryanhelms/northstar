---
type: Reference
title: Step Taxonomy & GitHub Labels
description: Orthogonal tiers, statuses, horizons, metadata fields, and standardized GitHub label taxonomy for Northstar roadmaps.
status: stable
tags: [reference, taxonomy, labels, metadata]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Step Taxonomy & GitHub Labels

Every step in `Roadmap-Registry.md` uses a lowercase `rm-NNN` identifier (avoiding false positives in uppercase ticket-token hygiene linters) and composable metadata dimensions mirrored onto GitHub Issues.

## Importance Tiers (`tier:*`)

- `north-star` — Prime objective defining the repository's end state (always promoted to Issue + highlighted in DAG).
- `critical` — Foundational requirement blocking a North Star.
- `very-important` — High-leverage core milestone.
- `nice-to-have` — Useful ergonomics or polish.
- `maybe-later` — Promising deferred bet with an explicit `revisit_trigger` evaluated on every run.
- `moonshot` — Speculative high-upside R&D bet incubated in `Roadmap-Ideas.md` and GitHub Discussions.

## Lifecycle Status & Horizons

- **Statuses:** `idea` · `proposed` · `ready` · `in-progress` · `blocked` · `shipped` · `parked` · `superseded`
- **Horizons:** `horizon:now` · `horizon:next` · `horizon:later` · `horizon:someday`
- **Human Steering (`human_pin: true`):** Editing any `tier:*`, `horizon:*`, or `status:*` label on a linked GitHub Issue—or reacting `🚀`/`👎` on a Northstar Discussion—sets `human_pin: true` so autonomous swarms never overwrite your priority decisions.

## Related Concepts

- [Universal Wiki Contract](../architecture/wiki-contract.md)
- [Tri-Agent Swarm Protocol](../architecture/tri-agent-swarm.md)
- [MCP Tools & CLI Reference](mcp-and-cli.md)
