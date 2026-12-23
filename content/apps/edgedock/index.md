---
name: "EdgeDock"
summary: "Lists running Claude Code, Codex and Antigravity sessions at the screen edge, with approvals and team tasks."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - codex
  - agents
  - usage-tracking
  - mcp
  - menu-bar
repository: https://github.com/z5396120-maker/edgedock
website: https://github.com/z5396120-maker/edgedock
license: "MIT"
licenseUrl: https://github.com/z5396120-maker/edgedock/blob/main/LICENSE
download: https://github.com/z5396120-maker/edgedock/releases/latest
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/z5396120-maker/edgedock
  - https://github.com/z5396120-maker/edgedock/blob/main/LICENSE
  - https://github.com/z5396120-maker/edgedock/releases/tag/v2.1.0
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/z5396120-maker/edgedock/releases/download/v2.1.0/EdgeDock-2.1.0-mac-apple-silicon.dmg
    credit: EdgeDock contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EdgeDock is for the moment when several coding agents run at once and you lose track of them. Each session of Claude Code, Codex or Antigravity becomes a bookmark on a thin rail at the edge of the screen, showing its current step and whether it is waiting for you.

- Permission requests from Claude Code and Codex can be allowed or denied on the rail. The original prompt stays open, and the first answer counts.
- Questions with fixed choices appear as a card.
- Remaining 5-hour and 7-day quota is listed for each vendor.
- A panel shows the conversation and lets you send a message to the session.

Agents can also work as a team. One session leads, brings in others and hands out parts of a task, and in a Git project each member edits its own copy. A member never gets more rights than its lead.

Look closely at the setup step. The Connect button edits the settings of the tools it finds: it registers a local server, adds hooks and writes a short block of rules into files such as CLAUDE.md and AGENTS.md. Backups are made first. Before you delete the app, those entries have to be removed by hand.

Sessions and plans stay on your Mac, on a board that answers local programs only. The agents themselves still use your own accounts.

Version 2.1.0 needs Apple silicon and macOS 13 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
