---
type: Architecture
title: Agent Bus Extension Integration
description: How Northstar attaches to agent-bus via the native SubprocessExtension (JSON-RPC 2.0 v1) and WebhookExtension interfaces without modifying agent-bus core.
status: stable
tags: [architecture, agent-bus, extensions, webhooks, nats]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:48:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Agent Bus Extension Integration

`agent-bus` enforces a strict **transport-only** boundary — roadmap logic, GitHub API calls, and task semantics must never be added to `agent-bus` core. Instead, Northstar plugs directly into `agent-bus`'s existing **Backbone Extension Framework** (`ExtensionHost`) via two zero-coupling contracts:

## 1. Native `SubprocessExtension` Bridge (`node scripts/northstar.mts extension`)

`lib/runtime/agent-bus-extension.mts` implements `agent-bus`'s exact `SubprocessProtocolVersion = 1` wire protocol (`initialize`, `event`, `eventBatch`, `pollInbound`, `ackInbound`, `nackInbound`, `health`, `shutdown`).

Register Northstar in your user-local `agent-bus` config (`~/.config/agent-bus/config.json`) with SHA-256 pinning and room/marker scoping:

```json
{
  "extensions": [
    {
      "name": "northstar-bridge",
      "type": "subprocess",
      "mode": "bridge",
      "command": "node",
      "args": ["/path/to/northstar/scripts/northstar.mts", "extension"],
      "rooms": ["roadmap-*"],
      "markers": ["NORTHSTAR-EVENT", "NORTHSTAR-SWARM", "DECISION"],
      "env_vars": ["GH_TOKEN"]
    }
  ]
}
```

**What `agent-bus` `ExtensionHost` gives Northstar automatically:**
- Durable per-extension NATS JetStream sequence checkpoints (`ABUS_<ns>`).
- Instant pause/resume kill switches (`agent-bus extension pause northstar-bridge`).
- Loop prevention via `via: ["northstar-bridge"]` headers and mandatory secret scrubbing.
- Automatic Dead-Letter Queue capture and replay (`agent-bus extension dlq replay northstar-bridge`).

## 2. Outbound `WebhookExtension` Verification (Cloudflare Worker Interop)

When deploying Northstar's webhook router on Cloudflare Workers, `verifyAgentBusWebhookSignature` in `lib/core/webhook-router.mts` verifies `agent-bus`'s outbound `WebhookExtension` deliveries (`X-Agent-Bus-Signature-256` + `X-Agent-Bus-Timestamp` replay-skew window) alongside GitHub's `X-Hub-Signature-256`, using Web Standard `crypto.subtle` with zero Node.js dependencies.

## Related Concepts

- [Event-Driven Webhook Router](webhook-router.md)
- [Tri-Agent Swarm Protocol](tri-agent-swarm.md)
- [Design Patterns & Strict TypeScript](patterns.md)
