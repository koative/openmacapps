---
name: "SpaceO"
summary: "Gives AI agents their own hidden display, so they can operate Mac apps while you keep using yours."
category: "AI"
tags:
  - agents
  - computer-use
  - mcp
  - automation
  - display
repository: "https://github.com/ParthJadhav/SpaceO"
website: "https://www.parthjadhav.com/products/spaceo"
license: "MIT"
licenseUrl: "https://github.com/ParthJadhav/SpaceO/blob/main/LICENSE"
download: "https://github.com/ParthJadhav/SpaceO/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/ParthJadhav/SpaceO"
  - "https://github.com/ParthJadhav/SpaceO/blob/main/LICENSE"
  - "https://github.com/ParthJadhav/SpaceO/releases/tag/v1.1.2"
  - "https://www.parthjadhav.com/products/spaceo"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ParthJadhav/SpaceO/releases/download/v1.1.2/SpaceO-1.1.2-macOS-arm64.dmg
    credit: SpaceO contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SpaceO lets an AI agent click and type in real Mac apps without taking over your screen. It creates virtual displays with no monitor behind them, places the agent's windows there and sends actions straight to those windows, so your pointer stays where you left it.

- The SpaceO Viewer app shows each session, what the agent did and what its display looks like. You can pause a session or take control of it.
- Several agents can work at once, each with its own windows, on separate displays or sharing one in tiles.
- Agents connect over MCP. The installer can set up Claude Code, Codex, Cursor and Claude Desktop.
- Each action reports back as confirmed, unconfirmed or refused.

Supported targets are apps built for macOS and Chromium browsers. Electron apps such as VS Code are refused, because they can pull the focus to themselves.

This is not a sandbox. Whatever the agent opens runs as your own user, with your files, logins and network, so a separate account or a virtual machine is the safer place for work you do not trust. Accessibility and Screen Recording permission are required. The displays depend on private macOS interfaces, and a system update could break them.

The disk image holds Viewer and the `spaceo` command. A one-line installer from the project does the same and checks the signature first. Version 1.1.2 is notarized by Apple and needs an Apple silicon Mac with macOS 14 or later. You bring the agent yourself, along with any account it needs.
