---
type: Architecture
title: Design Patterns & Strict TypeScript
description: Browser-native strict TypeScript core, Gang of Four patterns, Enterprise Integration Patterns, and Atomic Design frontend architecture powering Northstar.
status: stable
tags: [architecture, typescript, gof, eip, atomic-design]
generated:
  by: northstar/0.1.0
  at: "2026-12-11T01:45:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Design Patterns & Strict TypeScript

Northstar runs **100% browser-native strict TypeScript** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `erasableSyntaxOnly`, `verbatimModuleSyntax`) with zero runtime dependencies. Every file inside `lib/core/*.mts` has zero `node:*` imports (enforced by automated tests) so the exact same domain core runs in Node 24 natively, Cloudflare Workers, and the browser frontend under `site/src/`.

## Gang of Four (GoF) Patterns

- **Facade:** `RoadmapCoreFacade` (`lib/core/facade.mts`), `NorthstarRuntimeFacade` (`lib/runtime/github-adapter.mts`), and `RoadmapExplorerFacade` (`site/src/state/roadmapExplorerFacade.ts`).
- **Strategy & Fixed Registry Factories:** `RENDERER_REGISTRY` (`ArtifactRendererStrategy`), `AUTONOMY_POLICY_REGISTRY` (`AutonomyPolicyStrategy`), and `DEFAULT_WEBHOOK_RULES` (`WebhookRuleStrategy`).
- **Chain of Responsibility:** `ValidationPipeline` (`SchemaValidationStage` → `ReferenceIntegrityStage` → `AcyclicDagStage`) plus webhook admission stages.
- **Command & Memento:** Declarative `SyncCommand[]` plans and `RegistryHistoryCaretaker` (`RegistryMemento` snapshots via `structuredClone` for diffing and undo).
- **Observer:** Browser-native `EventTarget`-backed `DomainEventBus`.
- **Composite:** `PortfolioComposite` → `HorizonComposite` → `StepLeaf` recursive progress rollup.

## Enterprise Integration Patterns

- **Envelope Wrapper:** Immutable `NorthstarEnvelope<TPayload>` carrying `correlationId`, `causationId`, `producer`, and `channel`.
- **Channel Adapter:** `GitHubWikiChannelAdapter`, `gh` CLI Issues/Discussions/Projects adapters, and `createWebhookFetchHandler`.
- **Scatter-Gather & Aggregator:** Tri-agent Round 1/Round 2 coordination, `ProposalAggregator`, and `WebhookBurstAggregator`.
- **Content-Based Router & Recipient List:** `SyncCommandRouter` and `WebhookProcessor`.
- **Idempotent Receiver / Deduplicator:** `IdempotencyLedger` (`X-GitHub-Delivery`) and `<!-- roadmap-id: rm-NNN -->` body correlation markers.
- **Message Filter, Dead Letter Channel, Wire Tap & Control Bus:** Bot anti-loop filtering, `DeadLetterChannel`, `AuditWireTap`, and `AutonomyPolicyStrategy` + `human_pin` protection.

## Atomic Design Frontend (`site/src/`)

Built strictly on `@ryanhelms/tokens`, `@ryanhelms/ui`, and `@ryanhelms/docs`:
- **Atoms:** `TierChip`, `StatusIndicator`
- **Molecules:** `ScorecardCard`, `StepInspectorCard`, `WebhookEventCard`
- **Organisms:** `InteractiveDagSvg` (accessible browser-native SVG DAG), `WebhookRouterWorkbench`, `NorthstarWorkbench`
- **Templates:** `NorthstarSiteTemplate`
- **Pages:** `NorthstarSitePage`

## Related Concepts

- [Universal Wiki Contract](wiki-contract.md)
- [Event-Driven Webhook Router](webhook-router.md)
- [MCP Tools & CLI Reference](../reference/mcp-and-cli.md)
