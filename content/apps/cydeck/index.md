---
name: "Cydeck"
summary: "Shows CPU, GPU, memory, disk and network load in the menu bar and finds processes that AI coding agents leave running."
category: "Utilities"
tags:
  - system-monitor
  - monitoring
  - menu-bar
  - mcp
alternativeTo:
  - istat-menus
repository: "https://github.com/oozoofrog/cydeck"
website: "https://oozoofrog.dev/cydeck/"
license: "MIT"
licenseUrl: "https://github.com/oozoofrog/cydeck/blob/main/LICENSE"
download: "https://github.com/oozoofrog/cydeck/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources:
  - "https://github.com/oozoofrog/cydeck"
  - "https://github.com/oozoofrog/cydeck/blob/main/LICENSE"
  - "https://github.com/oozoofrog/cydeck/releases/tag/v1.10.1"
  - "https://github.com/koative/openmacapps/issues/129"
screenshots:
  - src: ./assets/panel.png
    alt: "The Cydeck panel with a cutaway of a Mac mini, CPU, GPU, memory, disk, network and power readings, a CPU history chart and the start of the process list, a documentation preview with sample content."
    source: https://github.com/oozoofrog/cydeck/blob/v1.10.1/docs/assets/cydeck-panel-en.png
    credit: oozoofrog
  - src: ./assets/processes.png
    alt: "The Cydeck process list sorted by CPU with a node process marked as the culprit, above an orphan list of two processes left by ended agent sessions, a documentation preview with sample content."
    source: https://github.com/oozoofrog/cydeck/blob/v1.10.1/docs/assets/cydeck-processes.png
    credit: oozoofrog
assets:
  - path: ./assets/panel.png
    source: https://github.com/oozoofrog/cydeck/blob/v1.10.1/docs/assets/cydeck-panel-en.png
    credit: oozoofrog
    license: MIT; upstream project documentation asset
  - path: ./assets/processes.png
    source: https://github.com/oozoofrog/cydeck/blob/v1.10.1/docs/assets/cydeck-processes.png
    credit: oozoofrog
    license: MIT; upstream project documentation asset
  - path: ./assets/icon.png
    source: https://github.com/oozoofrog/cydeck/releases/download/v1.10.1/Cydeck-1.10.1-universal.dmg
    credit: oozoofrog
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cydeck puts live CPU, GPU, memory, disk and network readings in the menu bar as small pixel gauges, and you pick which of the five appear. Click it for a panel with a cutaway of your Mac, a short history chart and a process list sorted by CPU, memory or disk. The list marks the process behind an overload. It also draws the process trees of AI coding agents such as Claude Code and Codex. Processes still running after an agent session ends go to an orphan list, where Quit sends one SIGTERM after you confirm. A `cydeck` command and a local MCP server give agents the same readings through 14 tools, and Connect in the panel registers the server with Claude Code, Codex, Cursor, Claude Desktop or Antigravity. Compared with iStat Menus, it has fewer sensor views but follows agent processes and answers agents directly.

Version 1.10.1 is a universal build for Apple silicon and Intel on macOS 14 or later, signed with a Developer ID and notarized. It can read only your own user's processes. The MCP server talks over stdio and opens no network port. Its tools only read: none of them signals a process, and the programs they start are fixed system tools such as `xcrun` and `sample`. Connect edits the agent's MCP configuration file after saving a backup copy. Cydeck checks GitHub for a new release after launch and every six hours, then downloads it in the background. Before installing, it verifies the SHA-256 digest, the developer's signing team and Gatekeeper's assessment. You can turn the checks off from the menu bar item's right-click menu. The project started in November 2026 with a single developer and has shipped several releases in one day.
