---
name: "CodeBurn"
summary: "Shows what AI coding tools cost you, broken down by project, model, branch and task, from a menu bar app or dashboard."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - statistics
  - cross-platform
repository: https://github.com/getagentseal/codeburn
website: https://codeburn.app
license: "MIT"
licenseUrl: https://github.com/getagentseal/codeburn/blob/main/LICENSE
download: https://github.com/getagentseal/codeburn/releases
homebrew: "codeburn-app"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/getagentseal/codeburn
  - https://github.com/getagentseal/codeburn/blob/main/LICENSE
  - https://github.com/getagentseal/codeburn/releases
  - https://codeburn.app
  - https://codeburn.app/docs/privacy
  - https://github.com/getagentseal/codeburn/blob/main/docs/menubar.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/getagentseal/codeburn/main/app/build/icon.icns
    credit: "AgentSeal and CodeBurn contributors"
    license: "MIT repository asset; trademarks retained"
---

CodeBurn tells you where your AI coding money went. It reads the session files that Claude Code, Codex, Cursor and dozens of other tools already write to disk, prices the tokens and breaks the total down by project, model, git branch and task. No account is needed.

- A desktop app that drills from a total down to single sessions and turns
- A menu bar item with the day's spend, plus an optional screen-edge dock of quota rings
- A terminal dashboard and a browser view
- An optimize command that flags wasted tokens and can apply fixes, with backups and undo

Dollar figures are calculated at API prices, so on a subscription they are not your bill. Some tools record no token counts, and those sessions are marked as estimates.

The developer says prompts, code, file names and project names are never sent. Price lists and exchange rates are downloaded, quota checks contact your providers, and Cursor users have their usage export fetched from cursor.com. The desktop and menu bar apps can also send anonymous telemetry, including model and tool names. The project's own pages disagree on whether it starts switched on, so check it in Settings. The command-line tool sends none.

Mac builds cover Apple silicon and Intel. Installing the command line through npm needs Node.js 22.15 or later.
