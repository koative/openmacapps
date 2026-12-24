---
name: "Hammerdeck"
summary: "Keyboard window grids and moves across displays, plus rules that rearrange windows when displays or apps change."
category: "Productivity"
tags:
  - window-management
  - keyboard-shortcuts
  - display
  - automation
repository: "https://github.com/kouxing2000/hammerdeck"
website: "https://hammerdeck.peach-studio.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/kouxing2000/hammerdeck/blob/master/LICENSE"
download: "https://github.com/kouxing2000/hammerdeck/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kouxing2000/hammerdeck"
  - "https://github.com/kouxing2000/hammerdeck/blob/master/LICENSE"
  - "https://github.com/kouxing2000/hammerdeck/releases"
  - "https://hammerdeck.peach-studio.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kouxing2000/hammerdeck/master/design/AppIcon.png"
    credit: "Hammerdeck contributors"
    license: "GPL-3.0 code license; icon terms not stated upstream; trademarks retained"
---

Press a hotkey or chord to place windows on built-in grids, throw them across displays, or swap two displays' windows. Hammerdeck embeds a Lua engine inside a Swift app, yet you configure every toggle, option, and trigger visually without writing code.

The window suite, shortcut confirmation, and automated-run notifications start enabled; other features stay off until you turn them on. Beyond hotkeys, a rules engine reacts to connected displays, app launches, power changes, or light and dark mode to rearrange layouts or run macOS Shortcuts.

- Grid, Snap, and Mode handle 2x2, 3x3, or 6-cell placement, saved rectangles, cross-display moves, and modal adjustments, with single-step undo.
- Deck and Fan organize crowded screens so every window stays reachable, and a brief chip confirms each shortcut press.
- Optional modules add a Command Palette, browser tab switchers, and Clipboard History that excludes password-manager entries.
- Custom Lua extensions load from a folder, with an optional loopback-only MCP server for agent testing.

Universal builds require macOS 13 or later and include Developer ID signing and notarization. Automatic updates prompt before installing. Window control needs Accessibility, browser features need Automation, and Full Disk Access is only for the Empty the Trash rule. No account, cloud, or subscription is required; logs stay local. Optional features like Bing Daily Wallpaper, Tab Switcher, Quick Sites, and AI Text Actions (using your own OpenAI key in Keychain) use the network, and Hammerdeck checks for updates.
