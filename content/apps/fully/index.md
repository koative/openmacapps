---
name: "Fully"
summary: "Fills the screen with a window when you double-click its title bar, and the window keeps that size when dragged."
category: "Utilities"
tags:
  - "window-management"
  - "window-manager"
  - "mouse"
repository: "https://github.com/geragarazagh/fully"
website: "https://geragaraza.com/apps/fully/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/fully/blob/main/LICENSE"
download: "https://github.com/geragarazagh/fully/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/fully"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/fully"
  - "https://github.com/geragarazagh/fully/releases/tag/v0.5"
  - "https://geragaraza.com/apps/fully/"
  - "https://github.com/geragarazagh/fully/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/fully/blob/main/skills/fully/SKILL.md"
  - "https://github.com/geragarazagh/fully/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/fully/blob/main/docs/icon.png", "credit": "Fully contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Double-click the title bar of a window and it grows to fill the screen, up to the menu bar and the Dock. The system can do that by itself, but its version makes a tile: drag the window away and it shrinks back to the old size. Fully sets an ordinary size instead, so a filled window stays filled when you move it to another display or push it aside.

It listens for that one gesture and has no grid, no shortcuts for halves and quarters, and no menu bar icon. The small settings window shows whether the double-click action of macOS is still turned on and lets Fully open at login. After that you can close it.

From Terminal, `fully-cli fill` does the same to the front window, or to the window of an app you name. When a window refuses to fill, `fully-cli why` reports the reason for the spot under the pointer.

The app looks at mouse clicks only and never sees the keyboard. It needs the Accessibility permission to resize the windows of other apps. A second edition has no window at all and takes every setting as a command.

Version 0.5 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
