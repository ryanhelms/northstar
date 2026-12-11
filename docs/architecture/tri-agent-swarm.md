---
type: Architecture
title: Tri-Agent Swarm Protocol
description: Four-round Scatter-Gather and Cross-Critique protocol coordinating Antigravity, Claude Code, and Codex with hybrid agent-bus and headless CLI transport.
status: stable
tags: [architecture, swarm, claude, codex, antigravity, agent-bus]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Tri-Agent Swarm Protocol

Northstar eliminates single-model blind spots by combining three distinct harnesses with complementary personas:

| Agent | Persona | Primary Mandate |
| :--- | :--- | :--- |
| **Antigravity (Gemini)** | Coordinator & Possibilities Explorer | Recon harvesting, divergent `moonshot`/`maybe-later` brainstorming, synergy discovery, deterministic DAG/Wiki synthesis, GitHub publishing |
| **Claude (Claude Code)** | Trajectory Architect & Product Visionary | North Star progress evaluation, emergent leverage unlocked by shipped PRs, `revisit_trigger` checks, Trajectory Drift detection |
| **Codex** | Engineering Reality & Dependency Auditor | Read-only codebase verification of `exit_criteria` before marking `shipped`, hidden technical dependencies, effort/risk realism, Non-Goal defense |

## Hybrid Transport (`PEER_MODE: hybrid`)

1. **Live `agent-bus` Mode:** When active Claude Code or Codex sessions are connected to `agent-bus` for the repository, Antigravity invites them into a dedicated `roadmap-<repo>` room (strictly transport-only).
2. **Headless CLI Fallback:** When running solo or via scheduled Antigravity `/automation`, bridge workers execute real read-only CLI sessions with session resumption for Round 2 Cross-Critique:
   - Claude: `claude -p --session-id <UUID> --allowedTools "Read,Grep,Glob,Bash(git log *),Bash(git status *)" --output-format json` → Round 2 via `--resume <UUID>`.
   - Codex: `codex exec -s read-only -o <file>` → Round 2 via `codex exec resume --last -o <file>`.

## Four Rounds

1. **Round 0 (Recon):** `northstar_harvest` gathers Wiki files, git commits, PRs, Releases, Issues (reconciling human label pins), Milestones, Discussions + emoji reactions, and Projects v2.
2. **Round 1 (Scatter-Gather):** Independent parallel generation by Claude, Codex, and Antigravity with zero cross-visibility to prevent groupthink.
3. **Round 2 (Cross-Critique Debate):** Resumed sessions vote `ENDORSE`, `REFINE`, `DEFER_MAYBE_LATER`, `REJECT_NON_GOAL`, or `ESCALATE_TO_HUMAN`. Majority Non-Goal rejections route to `DeadLetterChannel`; genuine 2-vs-1 splits surface cleanly as `split-needs-human`.
4. **Round 3–4 (Merge, Validate & `full-auto` Sync):** `northstar_merge` → `northstar_validate` (acyclic DAG + secret scrub) → `northstar_sync` across GitHub Wiki, Labels, Milestones, idempotent Issues, Discussions, and Projects v2.

## Related Concepts

- [Universal Wiki Contract](wiki-contract.md)
- [Event-Driven Webhook Router](webhook-router.md)
- [Design Patterns & Strict TypeScript](patterns.md)
