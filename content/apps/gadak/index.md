---
name: "Gadak"
summary: "Mirrors Jira Cloud and Confluence content into a local SQLite file for offline search and SQL queries."
category: "Productivity"
tags:
  - search
  - local-first
  - sqlite
  - knowledge-base
repository: "https://github.com/midagedev/gadak"
website: "https://gadak.dev"
license: "Apache-2.0"
licenseUrl: "https://github.com/midagedev/gadak/blob/main/LICENSE"
download: "https://github.com/midagedev/gadak/releases/latest"
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/midagedev/gadak"
  - "https://github.com/midagedev/gadak/blob/main/LICENSE"
  - "https://github.com/midagedev/gadak/releases/download/v0.24.3/Gadak-0.24.3-arm64.dmg"
  - "https://gadak.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/midagedev/gadak/releases/download/v0.24.3/Gadak-0.24.3-arm64.dmg"
    credit: "Gadak contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Run SQL queries across your Jira issues and Confluence pages without waiting on a network connection. Gadak mirrors the projects and spaces you pick into a single local SQLite file. It holds issues, comments, history, and wiki pages. You can read the mirror through the Mac desktop app, a local browser tab, the CLI, or an MCP server for coding agents.

- Connects to Jira Cloud, Jira Server or Data Center, Linear, and a built-in local tracker.
- Sends edits, comments, transitions, and new issues to the source first before refreshing the local copy.
- Syncs every 60 seconds by default after an initial full download, with an hourly pass that removes issues you can no longer see.
- Omits Jira dashboards, sprint planning views, and the notification inbox, which stay in Jira.
- Available as an Apple silicon desktop app (with CLI included) via Homebrew, or as a CLI-only package whose `gadak serve` command opens the UI in a browser.

It requires no Gadak account, sends no telemetry, and talks only to the services you configure, while credentials stay in `~/.gadak/config.json` with mode `0600` rather than in the SQLite file. Four reads still contact Jira directly: attachments, `gadak issue --editmeta`, `gadak fields`, and `gadak api`. If you attach an AI agent, it sends what it reads to its model. It is 0.x software from one maintainer. The mirror is a disposable cache. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.
