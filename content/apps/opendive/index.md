---
name: "OpenDive"
summary: "Lets an AI model read the screen, click and type on your Mac, from the menu bar or through MCP."
category: "AI"
tags:
  - "computer-use"
  - "mcp"
  - "ai-agent"
  - "automation"
  - "menu-bar"
repository: "https://github.com/tony-sha/opendive"
website: "https://tony-sha.github.io/opendive/"
license: "MIT"
licenseUrl: "https://github.com/tony-sha/opendive/blob/main/LICENSE"
download: "https://github.com/tony-sha/opendive/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
homebrew: "tony-sha/tap/opendive"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/tony-sha/opendive"
  - "https://github.com/tony-sha/opendive/releases/tag/v1.3.0"
  - "https://tony-sha.github.io/opendive/"
  - "https://github.com/tony-sha/opendive/blob/main/README.md"
  - "https://github.com/tony-sha/opendive/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/tony-sha/opendive/blob/main/native/macos/assets/AppIcon-1024.png", "credit": "OpenDive contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Control-Space, write what you want done, and OpenDive carries it out in the apps on your screen by clicking and typing. You can also ask a question about what is currently visible. Pressing Escape twice stops it.

The same engine serves other AI programs. Claude Desktop, Cursor, Codex and similar clients can connect through MCP and use its tools to list windows, take pictures of them and operate controls. Some actions work on windows in the background without moving your pointer.

- Steps you repeat can be saved as macros and replayed.
- A control center in the browser, reachable only from this Mac, holds settings, activity and automations.
- A voice companion is in beta.

Giving software this much control calls for limits, and several are built in. Password managers and System Settings are always blocked. Terminal apps are blocked for MCP clients unless you allow them, and risky actions wait for confirmation. A read-only mode lets a client look without touching, which makes a sensible first run.

The menu bar agent needs a model for planning, through your own API key or a compatible local server. Screenshots and window text go to that model. Connecting an MCP client needs no extra key, though what it reads goes to that client's provider.

OpenDive asks for Screen Recording and Accessibility. It needs Apple silicon and macOS 14 or later. The app is ad-hoc signed and not notarized, so choose Open Anyway in Privacy & Security after the first attempt.
