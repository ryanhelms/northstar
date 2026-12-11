# Roadmap Registry

> Machine-parseable Single Source of Truth (SSOT) managed by **Northstar**.
> Visual diagrams and step cards in [Roadmap](Roadmap) are generated deterministically from this registry.
> Steps with `human_pin: true` are never downgraded or overwritten by autonomous swarm runs.

```yaml
schema_version: 1
repo: ryanhelms/northstar
last_run_at: "2026-12-11T04:25:08.672Z"
last_analyzed_sha: ce518a0
autonomy_mode: full-auto
north_stars:
  - id: NS-1
    title: "Universal Cross-Repo Wiki & GitHub Compass"
    outcome: "Every repo exposes canonical /wiki/Trajectory and /wiki/Roadmap synced idempotently with Labels, Milestones, Issues, Discussions, and Projects v2."
  - id: NS-2
    title: High-Signal Tri-Agent Swarm Evolution
    outcome: "Antigravity, Claude Code, and Codex audit shipped code, debate disagreements without groupthink, and preserve human pins and genuine splits."
  - id: NS-3
    title: Event-Driven Reactive Autonomy
    outcome: Cloudflare Worker EIP webhook routing and agent-bus SubprocessExtension kickstart fast-path syncs or swarms with zero loops and zero edits to agent-bus core.
steps:
  - id: rm-001
    title: "v0.1.0 Browser-Native Strict TS Core, MCP/CLI & Atomic Design Site"
    summary: "Zero-dependency browser-native lib/core/*.mts (DAG, GoF/EIP orchestration, webhook router library), Node 24 runtime adapters, 10-tool MCP server, 6 skills, SubprocessProtocolVersion=1 worker, OKF 0.2 docs, and live northstar.helms.ai site."
    rationale: "Establishes the verified v0.1.0 shipped baseline published to ryanhelms/marketplace#40 and northstar.helms.ai."
    north_stars: [NS-1, NS-2, NS-3]
    tier: critical
    status: shipped
    horizon: now
    effort: L
    impact: Transformative
    confidence: High
    risk: Low
    risk_note: 19 backend tests and 18 frontend specs pass; expand edge-case coverage as runtime features ship.
    tags: [foundation, typescript, gof, eip, atomic-design]
    depends_on: []
    synergizes_with: [rm-002, rm-003, rm-004]
    superseded_by: null
    exit_criteria:
      - "lib/core/*.mts has zero node:* imports and passes strict tsc --noEmit"
      - "npm test (19 tests), site:test (18 specs + build), and claude plugin validate --strict pass"
      - "Published to ryanhelms/marketplace#40 and live on https://northstar.helms.ai"
    revisit_trigger: null
    human_pin: true
    shipped_evidence:
      - commit 04f8a01
      - "ryanhelms/marketplace#40"
      - "https://northstar.helms.ai/version.json"
    github:
      issue: 6
      pr: null
      milestone: "v0.1: Foundation"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Baseline matches 04f8a01; note test breadth so future audits stay rigorous.
      codex: "Verified 19 tests, typecheck, rulebook sync, and static-site deploy validation pass at 04f8a01."
      antigravity: Browser-native core shared seamlessly between Node 24 CLI/MCP and northstar.helms.ai.
    updated_at: 2026-12-11
  - id: rm-002
    title: "Resumable Wiki Init & Live Dogfooding on ryanhelms/northstar"
    summary: "Distinguish disabled wiki, missing first page, and auth/clone errors in CLI/MCP, preserve human-owned Trajectory byte-for-byte, and verify a zero-diff second sync on ryanhelms/northstar."
    rationale: "NS-1 cannot be credible for sibling repos until Northstar's own repo passes a resumable, idempotent zero-diff second sync."
    north_stars: [NS-1]
    tier: critical
    status: shipped
    horizon: now
    effort: S
    impact: High
    confidence: High
    risk: Low
    risk_note: GitHub requires a 1-time Web UI first page before .wiki.git accepts git clone.
    tags: [dogfood, wiki, onboarding, idempotency]
    depends_on: [rm-001]
    synergizes_with: [rm-005, rm-006]
    superseded_by: null
    exit_criteria:
      - "CLI and MCP distinguish published, previewed, staged, and failed wiki outcomes cleanly"
      - All 6 canonical wiki pages live on ryanhelms/northstar with Trajectory.md preserved
      - A second consecutive northstar_sync on an unchanged registry produces zero wiki or GitHub mutations
    revisit_trigger: null
    human_pin: false
    shipped_evidence:
      - "ryanhelms/northstar#20"
      - "https://github.com/ryanhelms/northstar/releases/tag/v0.3.0"
      - "https://github.com/ryanhelms/northstar/wiki/Roadmap"
    github:
      issue: 7
      pr: 20
      milestone: "v0.2: Live Autonomy"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: "Separating disabled, uninitialized, and auth errors with a zero-diff second sync is the exact right gate."
      codex: Require actionable recovery and byte-for-byte preservation of Trajectory and human pins.
      antigravity: Unblocks weekly scheduled dogfooding and sibling repository onboarding.
    updated_at: 2026-12-11
  - id: rm-003
    title: Deploy Production Cloudflare Webhook Router Worker with Durable Objects
    summary: "Build and deploy a dedicated Cloudflare Worker (worker/) hosting createWebhookFetchHandler backed by per-repo Durable Objects for durable IdempotencyLedger, alarm-driven WebhookBurstAggregator coalescing, fail-closed HMAC-SHA256 secret enforcement, explicit repo allowlist, and GitHub repository_dispatch / agent-bus fan-out."
    rationale: "v0.1.0 ships the routing library in memory only; Durable Objects make NS-3 edge deduplication, coalescing, and failover genuinely durable across Cloudflare isolates."
    north_stars: [NS-3]
    tier: north-star
    status: shipped
    horizon: now
    effort: L
    impact: Transformative
    confidence: High
    risk: High
    risk_note: Must fail closed when signing secret is absent and persist accepted deliveries before returning HTTP 202.
    tags: [cloudflare-workers, durable-objects, webhooks, eip]
    depends_on: [rm-001]
    synergizes_with: [rm-004, rm-007]
    superseded_by: null
    exit_criteria:
      - Dedicated worker/ wrangler.jsonc (no hardcoded account_id) deploys cleanly via CI with per-repo Durable Object storage
      - "Missing secret, invalid X-Hub-Signature-256, or unapproved repo fails closed (401/403) with zero dispatches"
      - Deliveries persist before 202 ack; burst of 5+ events coalesces into one alarm-driven flush with zero duplicate effects
      - "Root package.json stays zero-dependency and lib/core/*.mts stays 100% browser-native"
    revisit_trigger: null
    human_pin: false
    shipped_evidence:
      - "ryanhelms/northstar#18"
      - "ryanhelms/northstar#19"
      - "https://northstar-webhook.killacoda.workers.dev/health"
    github:
      issue: 8
      pr: 18
      milestone: "v0.2: Live Autonomy"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Deploy Worker + DO core first without blocking on the separate agent-bus WebhookExtension endpoint.
      codex: Persist accepted deliveries before ack and prove alarm retries coalesce safely.
      antigravity: Resolves isolate eviction and enables clean cloud failover via repository_dispatch.
    updated_at: 2026-12-11
  - id: rm-004
    title: Register SHA-256-Pinned northstar-bridge in Local agent-bus ExtensionHost
    summary: "Wire scripts/northstar.mts extension with recoverable disk-backed inbound spooling and register it in local agent-bus config using the name-keyed extensions map, verified SHA-256 pinning, strict room/marker scoping, and live agent-bus extension health verification without modifying agent-bus core."
    rationale: "Closes the live NS-3 bridge into local Antigravity, Claude Code, and Codex sessions via agent-bus's native SubprocessProtocolVersion=1 host."
    north_stars: [NS-3]
    tier: critical
    status: shipped
    horizon: now
    effort: M
    impact: High
    confidence: High
    risk: Medium
    risk_note: Verify bot-actor/managed-marker identity to prevent self-triggered loops and persist queued inbound items across restarts.
    tags: [agent-bus, subprocess-extension, sha256, nats]
    depends_on: [rm-001]
    synergizes_with: [rm-003, rm-005]
    superseded_by: null
    exit_criteria:
      - Local agent-bus config registers northstar-bridge as a name-keyed subprocess extension with verified sha256 pin and room/marker filters
      - agent-bus extension health reports northstar-bridge healthy via real initialize/health/shutdown handshake
      - Inbound spool survives restart/nack without dropping items or emitting duplicate room posts; zero edits to agent-bus core
    revisit_trigger: null
    human_pin: false
    shipped_evidence:
      - "https://github.com/ryanhelms/northstar/releases/tag/v0.2.0"
      - "ryanhelms/agent-bus#45"
      - "agent-bus extension health northstar-bridge -> ok:true (durable_spool:true)"
    github:
      issue: 9
      pr: null
      milestone: "v0.2: Live Autonomy"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: "Ensure the bridge's GitHub write identity matches the anti-loop filter to avoid webhook loops."
      codex: "Use agent-bus's name-keyed map + sha256 pin and prove recoverable delivery through the real host."
      antigravity: Wire live callbacks and spool persistence into scripts/northstar.mts extension.
    updated_at: 2026-12-11
  - id: rm-005
    title: "Weekly Antigravity Scheduled Swarms & Anti-Groupthink Calibration"
    summary: "Activate a recurring weekly Antigravity scheduled automation for ryanhelms/northstar requiring 3 attributable peer reviews (Antigravity, Claude Code, Codex) plus browser-native SwarmCalibrationAnalyzer telemetry tracking dissent rate, human_pin overrides, and rotating Round 2 Devil's Advocate nudges."
    rationale: Turns NS-2 from a one-off pilot into a self-calibrating weekly ritual that detects groupthink and drift automatically.
    north_stars: [NS-2]
    tier: very-important
    status: ready
    horizon: now
    effort: S
    impact: High
    confidence: High
    risk: Low
    risk_note: Use --ignore-user-config on headless Codex so user hooks cannot stall unattended runs.
    tags: [automation, antigravity, swarm, calibration]
    depends_on: [rm-002]
    synergizes_with: [rm-004]
    superseded_by: null
    exit_criteria:
      - Scheduled Antigravity sidecar runs weekly with verified least-privilege access_grants
      - "Each run logs 3 attributable peer critiques, preserves human pins, and never writes Trajectory.md"
      - "SwarmCalibrationAnalyzer reports dissent rate and injects rotating Devil's Advocate if unanimity exceeds 85% across 3 runs"
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: 10
      pr: null
      milestone: "v0.2: Live Autonomy"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Dissent-rate telemetry is the cheapest reliable anti-groupthink signal.
      codex: Require three attributable reviews and surface incomplete runs visibly in Roadmap-Log.
      antigravity: Bake --ignore-user-config for Codex CLI into swarm prompts for reliable unattended execution.
    updated_at: 2026-12-11
  - id: rm-006
    title: "Harden GitHub Projects v2 Custom-Field Sync & Same-Run Attachment"
    summary: "Extend GitHub sync to attach newly created issues in the same run and idempotently reconcile Projects v2 custom fields (Tier, Horizon, Effort, Step ID) via GraphQL with read-before-write diffing and option-by-name resolution."
    rationale: Moves Projects v2 from list/add-only to full two-way roadmap timeline fidelity without building a competing tracker UI.
    north_stars: [NS-1]
    tier: very-important
    status: proposed
    horizon: next
    effort: L
    impact: High
    confidence: High
    risk: Medium
    risk_note: Requires GitHub project token scope; resolve single-select option IDs by name to survive renames.
    tags: [projects-v2, graphql, github-steering]
    depends_on: [rm-002]
    synergizes_with: [rm-008]
    superseded_by: null
    exit_criteria:
      - Newly created roadmap issues attach to the configured Project v2 in the same sync run
      - "Tier, Horizon, Effort, and Step ID fields reconcile via read-before-write diff with zero writes on unchanged reruns"
      - Partial failures report per-field outcomes and converge idempotently on retry
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: 11
      pr: null
      milestone: "v0.3: Ecosystem Scale"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Resolve option IDs by name so reruns remain idempotent across option renames.
      codex: Prove field sync with a readback check and a zero-write rerun.
      antigravity: Completes all four GitHub surfaces in full-auto mode.
    updated_at: 2026-12-11
  - id: rm-007
    title: Verified-Transition Unblocked-Issue Notifications (20-Event Gate)
    summary: "Once the production Cloudflare Webhook Worker processes 20+ real GitHub events cleanly, automatically post exactly one managed comment on downstream tracked issues whose final upstream dependency is verified shipped."
    rationale: Follows the Trajectory decision trigger and turns dependency completion into actionable GitHub Issue momentum without spam or loops.
    north_stars: [NS-1, NS-3]
    tier: very-important
    status: blocked
    horizon: next
    effort: M
    impact: Medium
    confidence: High
    risk: Medium
    risk_note: "Key strictly to verified shipped transitions (not raw issue closure) and tag comments with <!-- northstar:managed -->."
    tags: [github-issues, dependencies, fast-path, anti-loop]
    depends_on: [rm-003, rm-004]
    synergizes_with: [rm-010]
    superseded_by: null
    exit_criteria:
      - At least 20 real GitHub webhook deliveries processed cleanly with zero duplicate actions or loops
      - Verified shipped transition posts exactly one managed comment per newly unblocked downstream issue
      - Replaying the delivery produces zero additional comments
    revisit_trigger: "When Cloudflare Webhook Worker processes >= 20 real GitHub events cleanly"
    human_pin: false
    shipped_evidence: []
    github:
      issue: 12
      pr: null
      milestone: "v0.3: Ecosystem Scale"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Keep gated on 20+ clean Worker events as specified in Trajectory.md.
      codex: Key notifications to verified DAG transitions rather than raw issue close events.
      antigravity: Split from PR Trajectory Compass so neither delays the other.
    updated_at: 2026-12-11
  - id: rm-008
    title: "Onboard Sibling Plugins (agent-bus, rulebook, plugin-forge) to Northstar"
    summary: "Initialize canonical /wiki/Trajectory, /wiki/Roadmap, and standardized labels across agent-bus, rulebook, and plugin-forge and add advisory Rulebook (.rules/) Non-Goal parity checks during harvest."
    rationale: "Delivers the Trajectory's Next-horizon rollout and unlocks the >= 3 repositories decision trigger for portfolio aggregation."
    north_stars: [NS-1, NS-2]
    tier: very-important
    status: proposed
    horizon: next
    effort: M
    impact: High
    confidence: High
    risk: Low
    risk_note: Keep .rules/ Non-Goal contradiction checks advisory so repos without rulebook work identically.
    tags: [onboarding, ecosystem, rulebook]
    depends_on: [rm-002, rm-006]
    synergizes_with: [rm-009]
    superseded_by: null
    exit_criteria:
      - "agent-bus, rulebook, and plugin-forge pass northstar_validate on live GitHub Wikis"
      - northstar_harvest reports advisory Non-Goal contradictions against .rules/ when present
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: 13
      pr: null
      milestone: "v0.3: Ecosystem Scale"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Split sibling onboarding into Next while keeping portfolio aggregation gated in Later.
      codex: Keep the Rulebook check advisory and apply the 3-repo gate strictly to portfolio aggregation.
      antigravity: "Directly unlocks the >= 3 repos Decision Trigger."
    updated_at: 2026-12-11
  - id: rm-009
    title: "Cross-Repo Portfolio Meta-Roadmap & Trigger Mesh"
    summary: "Extend PortfolioComposite into OrgPortfolioComposite across >= 3 Northstar repositories, rendering a unified read-only cross-repo Mermaid DAG (owner/repo#rm-NNN namespace) and resurfacing sibling triggers over agent-bus on upstream releases."
    rationale: "Compounds the universal wiki contract into an org-wide strategic radar once >= 3 repos adopt Northstar."
    north_stars: [NS-1, NS-3]
    tier: maybe-later
    status: parked
    horizon: later
    effort: L
    impact: Transformative
    confidence: Medium
    risk: Medium
    risk_note: "Namespace cross-repo IDs (owner/repo#rm-NNN) without breaking frozen schema_version 1."
    tags: [portfolio, composite, cross-repo, agent-bus]
    depends_on: [rm-008]
    synergizes_with: [rm-004]
    superseded_by: null
    exit_criteria:
      - "OrgPortfolioComposite aggregates >= 3 live /wiki/Roadmap-Registry repos with zero schema_version 1 changes"
      - Renders unified cross-repo Mermaid DAG and scorecard digest
    revisit_trigger: "When >= 3 repositories run Northstar wikis"
    human_pin: false
    shipped_evidence: []
    github:
      issue: null
      pr: null
      milestone: null
      discussion: 14
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: "Define owner/repo#rm-NNN namespace cleanly without changing schema_version 1."
      codex: "Keep deferred strictly until the >= 3 repository gate is satisfied."
      antigravity: "Aligns site/src/state/roadmapExplorerFacade.ts with Trajectory's >= 3 repo trigger."
    updated_at: 2026-12-11
  - id: rm-010
    title: Shift-Left PR Trajectory Compass Comment Action
    summary: "Ship a zero-dependency reusable GitHub Action running lib/core/*.mts on open PRs to upsert one idempotent <!-- northstar:managed --> comment mapping PRs to NS-* objectives, exit_criteria, and downstream steps unblocked on merge."
    rationale: Brings Northstar guidance directly into PR review independently of the 20-event Worker webhook gate.
    north_stars: [NS-1, NS-2]
    tier: very-important
    status: proposed
    horizon: next
    effort: M
    impact: High
    confidence: High
    risk: Low
    risk_note: Keep strictly single-comment idempotent and opt-in for untracked PRs to avoid noise.
    tags: [github-actions, dx, shift-left, steering-ux]
    depends_on: [rm-002]
    synergizes_with: [rm-007]
    superseded_by: null
    exit_criteria:
      - "Reusable zero-dependency workflow parses rm-NNN refs and upserts one <!-- northstar:managed --> comment"
      - Verified ignored by WebhookProcessor anti-loop filter
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: 15
      pr: null
      milestone: "v0.3: Ecosystem Scale"
      discussion: null
      project_item_id: null
    consensus:
      verdict: unanimous
      claude: Separating from rm-007 lets PR guidance ship without waiting on the 20-event Worker gate.
      codex: Track independently with explicit noise and anti-loop verification.
      antigravity: High-leverage steering UX right where engineering trade-offs happen.
    updated_at: 2026-12-11
  - id: rm-011
    title: "Counterfactual Trajectory Branching & Memento Scenario Wargaming"
    summary: "Extend RegistryHistoryCaretaker into a branching Memento Scenario Tree so Claude, Codex, and Antigravity can wargame competing Horizon-2 strategic paths read-only on northstar.helms.ai and export chosen branches to GitHub Discussion RFCs."
    rationale: Natural moonshot culmination of GoF Memento and browser-native RoadmapCoreFacade for high-stakes multi-quarter forks.
    north_stars: [NS-2]
    tier: moonshot
    status: idea
    horizon: someday
    effort: XL
    impact: Transformative
    confidence: Low
    risk: High
    risk_note: Keep scenario drafts isolated from live Registry and Trajectory until human reviews the Discussion RFC.
    tags: [moonshot, memento, simulation, workbench]
    depends_on: [rm-005]
    synergizes_with: [rm-009]
    superseded_by: null
    exit_criteria:
      - "Branching Memento diff reports critical-path, effort, and risk deltas across 2-3 scenarios"
      - Workbench displays read-only side-by-side comparison and exports RFC to GitHub Discussions
    revisit_trigger: "After >= 10 calibrated tri-agent swarm runs complete across >= 2 repos"
    human_pin: false
    shipped_evidence: []
    github:
      issue: null
      pr: null
      milestone: null
      discussion: 16
      project_item_id: null
    consensus:
      verdict: majority
      claude: Appropriate Later/Moonshot bet gated by 10+ calibrated runs.
      codex: Keep strictly isolated from live Registry until human approves the Discussion RFC.
      antigravity: Showcases browser-native GoF Memento architecture without competing with GitHub Issues.
    updated_at: 2026-12-11
  - id: rm-012
    title: Optional PR-Reviewable Mirror of Trajectory.md for High-Governance Repos
    summary: Evaluate whether Northstar should optionally support a PR-reviewable copy of Trajectory.md (inside OKF docs/ or a dedicated branch) synced to /wiki/Trajectory for teams wanting branch-protected PR reviews on North Star changes.
    rationale: "GitHub Wikis lack PR reviews and branch protection, yet maintaining a second copy creates a dual-SSOT risk and must respect OKF 0.2 loose-doc rules."
    north_stars: [NS-1]
    tier: maybe-later
    status: proposed
    horizon: later
    effort: M
    impact: Medium
    confidence: Medium
    risk: Medium
    risk_note: Dual source of truth can drift; placing loose root markdown violates OKF 0.2 hygiene.
    tags: [governance, wiki, rfc]
    depends_on: [rm-002]
    synergizes_with: []
    superseded_by: null
    exit_criteria:
      - Human owner decides whether Wiki remains sole SSOT or an opt-in OKF-compliant mirror is approved
    revisit_trigger: When an enterprise or high-governance repo requires branch-protected PR approval for Trajectory edits
    human_pin: false
    shipped_evidence: []
    github:
      issue: null
      pr: null
      milestone: null
      discussion: 17
      project_item_id: null
    consensus:
      verdict: split-needs-human
      claude: "ESCALATE_TO_HUMAN: Dual SSOT risks drift and breaks OKF loose-doc rules if placed at repo root."
      codex: "ESCALATE_TO_HUMAN: Keep Wiki authoritative unless owner explicitly approves PR-gated Trajectory governance."
      antigravity: Worth deciding early before onboarding regulated or team repositories.
    updated_at: 2026-12-11
```
