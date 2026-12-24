---
name: "Deskset"
summary: "Puts desktop widgets, a notch Dynamic Island, Widget Studio, and a Rainmeter skin engine on your Mac."
category: "Utilities"
tags:
  - widgets
  - desktop
  - customization
alternativeTo:
  - rainmeter
repository: "https://github.com/jokyme/Deskset"
website: "https://ideskset.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/jokyme/Deskset/blob/main/LICENSE"
download: "https://github.com/jokyme/Deskset/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jokyme/Deskset"
  - "https://github.com/jokyme/Deskset/blob/main/LICENSE"
  - "https://github.com/jokyme/Deskset/releases"
  - "https://ideskset.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/jokyme/Deskset/releases/download/v1.0.0/Deskset-1.0.0-arm64.dmg"
    credit: "jokyme"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Place live clocks, calendars, weather, and system monitors directly on your desktop, drawn with SwiftUI and AppKit rather than web views. Deskset keeps its Rainmeter skin engine, core widgets, basic Dynamic Island, and manual Widget Studio free forever. Optional Deskset Pro adds extra widgets, iCloud sync, Touch ID lock, multi-layouts, an expanded Dynamic Island toolbox, and AI authoring tools, starting with a 14-day trial without a credit card.

Unlike Rainmeter on Windows, Deskset runs skins natively on macOS, though Windows-only DLL plugins and executables cannot run.

- Native desktop widgets snap to a 16 pt grid in three sizes with Glass and Minimal appearances and multi-display position memory.
- The Rainmeter engine loads `.rmskin`, `.zip`, `.ini`, and folder skins with Lua 5.1.5 scripts and macOS hardware sensors.
- Dynamic Island tucks media controls, volume and brightness HUDs, alerts, and a three-item file shelf around the notch, hiding automatically in full screen.
- Widget Studio edits `.deskpack` TSX code alongside a live SwiftUI preview with hot reload.

Deskset needs macOS 14 Sonoma or later on Apple silicon or Intel Macs. Audio Spectrum and `AudioLevel` require macOS 14.2+, and offline Translate requires macOS 15+. It requests permissions only on demand. Community `.deskpack` widgets run in isolated JavaScriptCore realms without file, Keychain, clipboard, mail, or TOTP access. Rainmeter skins can run Lua scripts, fetch web pages, and execute commands, so load only trusted skins. Releases are signed with a Developer ID and notarized.
