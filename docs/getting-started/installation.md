---
type: Guide
title: Installation
description: Install Northstar across Claude Code, OpenAI Codex, and Google Antigravity.
status: stable
tags: [installation, quickstart, northstar]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-11T01:24:00Z"
stale_after: "2027-06-09T00:00:00Z"
---

# Installation

## Claude Code

```bash
/plugin install northstar --marketplace ryanhelms/marketplace
```

Or via CLI:

```bash
claude plugin marketplace add ryanhelms/marketplace
claude plugin install northstar@ryanhelms
```

## OpenAI Codex

```bash
codex plugin marketplace add https://github.com/ryanhelms/marketplace
```

## Google Antigravity

Copy the vendored `plugins/northstar` directory into `~/.gemini/config/plugins/northstar`.

Return to [Northstar Overview](overview.md).
