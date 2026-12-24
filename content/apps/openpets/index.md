---
name: "OpenPets"
summary: "Shared desktop pet that shows progress and messages from AI coding agents and local apps through MCP or a CLI."
category: "Utilities"
tags:
  - coding-agents
  - mcp
  - desktop
repository: "https://github.com/alterhq/openpets"
website: "https://openpets.sh"
license: "MIT"
licenseUrl: "https://github.com/alterhq/openpets/blob/main/LICENSE"
download: "https://github.com/alterhq/openpets/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/alterhq/openpets"
  - "https://github.com/alterhq/openpets/blob/main/LICENSE"
  - "https://github.com/alterhq/openpets/releases"
  - "https://openpets.sh"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/alterhq/openpets/main/Packaging/OpenPets.app/Contents/Resources/AppIcon.icns"
    credit: "OpenPets contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When you run several coding agents at once, OpenPets puts their status on one shared desktop pet instead of separate windows. Codex, Claude Code, Cursor, OpenCode, Pi CLI, and scripts can report updates over a local MCP server, a CLI, or the OpenPetsKit Swift package.

- Show threaded bubbles for running, review, done, failed, waiting, and general messages, replacing a bubble by reusing its thread ID.
- Trigger sprite animations without text, clear individual bubbles, or start and stop the pet through MCP tools or the CLI.
- Use the bundled Starcorn pet or add custom Codex Pets bundles containing a `pet.json` manifest and an 8-by-9 spritesheet.
- Toggle built-in plugins for macOS battery status, Claude Code quota clouds, and Codex usage rate-limit windows from the menu bar.
- Install the CLI shim from the paw menu to `~/.local/bin/openpets` to script notifications and checks.

OpenPets needs macOS 14 or later. Built-in plugins ship inside the app, while external plugin installs remain planned. Building from source requires Swift 6.0 or later and Xcode command line tools.

The MCP server binds only to `127.0.0.1` on port 3001 by default, and the CLI uses a local Unix socket. Setting the host to `0.0.0.0` or `::` exposes the server to your network. The optional Codex Usage plugin reads your local ChatGPT login token.
