---
description: "Core roadmap/trajectory mission, isomorphic architecture seams, and hard non-goal scope boundaries for northstar"
mode: always
priority: 10
---

# Northstar Mission, Architecture & Scope Guardrails

## Core Identity (What `northstar` Is)
`northstar` is strictly an **autonomous tri-agent (Antigravity, Claude Code, Codex) Product Trajectory, Roadmap Synthesis, Two-Way GitHub Steering, and Web-Standard EIP Webhook Routing system** backed by GitHub Wikis, Issues, Discussions, Milestones, and Projects v2.

Preserve these non-negotiable architectural seams on every change:
- **Zero runtime npm dependencies & isomorphic core**: Keep `lib/core/*.mts` pure Web-Standard TypeScript (`crypto.subtle`, `fetch`, zero `node:*` imports) so identical logic runs in Node 24 CLI/MCP, Cloudflare Workers, and the browser workbench.
- **Human trajectory sovereignty**: `Trajectory.md` and `human_pin: true` entries are human-owned ground truth; tri-agent swarm runs propose, critique, score, and reconcile roadmap steps without overriding human pins.
- **SPI & extension decoupling**: Discover harnesses, invoke turns, scrub egress payloads, and coordinate agent rooms strictly through Harness SPI ports (`harness-discovery@1`, `agent-invocation@0.1`, `agent-messaging@1`, `dlp-sanitizer@0.1`, `context-provider@1`) and `agent-bus` `SubprocessExtension` (`scripts/northstar.mts extension`) with clean CLI fallbacks.

## Hard Scope Boundaries (What `northstar` Must Not Become)
Keep `northstar` on course by rejecting out-of-scope domain creep and routing it to dedicated sibling systems:
1. **Not a general inter-agent message broker or chat transport**: Never build NATS/socket daemons, maildirs, or general room messaging inside `northstar`; delegate transport to `agent-bus` via `agent-messaging@1`.
2. **Not a Contract IDL compiler, IoC registry, or TCK runner**: Consume and provide standard contracts rather than re-implementing descriptor resolution, schema registries, or polyglot codegen (`harness-spi`).
3. **Not a disposable container, VM, or app-execution sandbox**: Never manage local loopback ports, Docker/Podman/Kubernetes lifecycles, or journaled runtime instances (`sbx`).
4. **Not a cross-harness rule or `execpolicy` projection compiler**: Surface concise roadmap context via `context-provider@1` without generating or mutating `AGENTS.md`, `CLAUDE.md`, or `.codex/rules/` (`rulebook`).
5. **Not an unreviewed application-code mutator**: Swarm runs steer roadmaps, ADRs, issues, milestones, and webhook triggers—never silently rewrite or force-push production application code behind the user's back.

## Trajectory Litmus Test & Verification
- **Litmus test before adding code**: Ask *"Does this synthesize, steer, reconcile, visualize, or event-route product trajectory and roadmap state?"* If it is transport, sandboxing, rule compilation, or generic IoC infrastructure, route it to the dedicated plugin via Harness SPI.
- **Verification**: Run `npm run typecheck && npm test && npm run validate && npm run check:rules` before opening or merging any PR.
