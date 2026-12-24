---
name: "Claudexor"
summary: "A local control plane that runs Claude Code, Codex, Cursor and OpenCode behind one interface with quota and cost tracking."
category: "AI"
tags:
  - coding-agents
  - agents
  - local-first
  - ssh
repository: https://github.com/razzant/claudexor
website: https://claudexor.ai/
license: MIT
licenseUrl: https://github.com/razzant/claudexor/blob/main/LICENSE
download: https://github.com/razzant/claudexor/releases
macos: "26"
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/razzant/claudexor
  - https://github.com/razzant/claudexor/blob/main/LICENSE
  - https://github.com/razzant/claudexor/releases
  - https://claudexor.ai/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/razzant/claudexor/main/apps/macos/ClaudexorApp/Sources/ClaudexorApp/Resources/AppIcon.png
    credit: "Anton Razzhigaev and Claudexor contributors"
    license: "MIT repository asset; Claudexor name and icon retained by the project"
---

When you juggle subscriptions across Claude Code, Codex CLI, Cursor CLI, OpenCode, Antigravity CLI, or Grok Build, Claudexor brings them into one local chat workspace.

Read-only questions resume each vendor's native session, while write turns arrive as inspectable patches or full file manifests. You can also run threads on a remote macOS or Linux machine over SSH with the system ssh binary, keeping the UI on your Mac.

- Runs best-of-N races across agents with independent reviewers and arbitration.
- Tracks named credential profiles per subscription and rotates unpinned runs off spent Antigravity, Claude, or Codex accounts.
- Tracks budgets without treating unknown costs as $0, paired with deterministic gates and protected paths.
- Updates its bundled engine in place from a signed, SHA-256-verified manifest and rolls back if the new engine fails to answer.

The signed and notarized Mac app requires macOS 26 or newer and bundles Node, though Git-backed worktrees need Git and you need a vendor CLI or API key. Log in through Claudexor, not the bare vendor CLI. The separate npm CLI needs Node.js 24.15 or newer, and `claudexor doctor` on a cold cache can contact configured providers and incur charges. The developer says everything runs locally with no telemetry. Once 6.10.0 serves a data root, older engines refuse it, with no automatic backup.
