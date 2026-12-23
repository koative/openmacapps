---
name: "Spare"
summary: "Shows which apps, projects and AI agents use the most CPU and memory, and what closing each one would affect."
category: "Utilities"
tags:
  - menu-bar
  - system-monitor
  - processes
  - memory
  - cpu
  - coding-agents
alternativeTo:
  - istat-menus
repository: https://github.com/coreyhaines31/spare
website: https://spareformac.com
license: "MIT"
licenseUrl: https://github.com/coreyhaines31/spare/blob/main/LICENSE
download: https://github.com/coreyhaines31/spare/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: coreyhaines31/tap/spare
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/coreyhaines31/spare
  - https://github.com/coreyhaines31/spare/blob/main/LICENSE
  - https://github.com/coreyhaines31/spare/releases/tag/v0.20.0
  - https://spareformac.com
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/coreyhaines31/spare/releases/download/v0.20.0/Spare-0.20.0-arm64.dmg
    credit: Spare contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Spare answers the question of what is slowing a Mac down, using names you recognize. Its menu bar panel adds up all the helper processes of an app, so a browser takes one line instead of fifty.

- Development servers are grouped by project folder, with the command and port.
- Coding agents such as Claude Code and Codex show whether they are working or waiting.
- A browser row opens to list its tabs, extensions and background parts, and a single heavy tab can be ended.
- Apps you left open but have not used for hours are listed together.
- System processes get a plain explanation and are never offered for closing.

Nothing is closed without your confirmation, and the dialog says what will be affected. Apps receive a normal quit request, so they can still ask you to save.

iStat Menus shows more numbers, including temperatures, fans and network traffic. Spare sticks to processor and memory use and spends its space on what is behind them.

A recap window charts the last day or week, with up to 30 days of history kept on the Mac. The spare command gives the same information in Terminal, and an agent that uses it to close something still needs your approval in the panel.

Launch at login is on from the first start and can be switched off in the gear menu. Version 0.20.0 needs Apple silicon and macOS 14 or later, and it is notarized. No account is needed.
