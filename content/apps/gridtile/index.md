---
name: "GridTile"
summary: "Keyboard window tiler: a shortcut and two grid-cell keys resize the focused window to span those cells."
category: "Utilities"
tags:
  - window-management
  - tiling
  - keyboard-shortcuts
  - menu-bar
alternativeTo:
  - magnet
repository: "https://github.com/ujwalnk/GridTile"
website: "https://ujwalnk.github.io/GridTile/"
license: "MIT"
licenseUrl: "https://github.com/ujwalnk/GridTile/blob/main/LICENSE"
download: "https://github.com/ujwalnk/GridTile/releases"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ujwalnk/GridTile"
  - "https://github.com/ujwalnk/GridTile/blob/main/LICENSE"
  - "https://github.com/ujwalnk/GridTile/releases/tag/v0.0.22"
  - "https://ujwalnk.github.io/GridTile/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/ujwalnk/GridTile/releases/download/v0.0.22/GridTile.dmg"
    credit: "Ujwal N K"
    license: "MIT; upstream app icon, trademarks retained"
---

When you want to reposition the focused window without touching the mouse, GridTile tiles it in three keystrokes. Press the default Control-Option-1 shortcut to show a grid overlay on the screen your mouse is on. Then press two cell keys to span the window across both, or Escape to cancel. It runs from the menu bar with no Dock icon and swallows cell keystrokes so they never leak to the app underneath. Tiled frames stay inside the screen's visible area, away from the menu bar, Dock, and notch.

You must grant Accessibility permission before GridTile can move or resize other windows, and the App Sandbox is disabled for that access. Because shortcuts use physical Carbon key codes, labels follow the US ANSI layout. The same physical key still works on non-US keyboards, though the displayed label may differ. The shortcut recorder does not warn if a cell shortcut matches another app's global shortcut.

Settings are stored in a JSON file at `~/Library/Application Support/GridTile/configuration.json`, written atomically and backed up as `.bak` if corrupt. GridTile targets macOS 14 and macOS 15 and is distributed as a direct download rather than through the Mac App Store. Building from source requires Xcode 15.2 or later. Unlike Magnet, GridTile is open source under the MIT license. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.
