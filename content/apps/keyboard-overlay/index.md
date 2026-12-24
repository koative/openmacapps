---
name: "Keyboard Overlay"
summary: "Draws a transparent on-screen keyboard over your desktop for any installed macOS keyboard layout."
category: "Utilities"
tags:
  - keyboard
  - on-screen-keyboard
  - keyboard-layout
  - accessibility
repository: "https://github.com/zorth64/KeyboardOverlay"
website: "https://github.com/zorth64/KeyboardOverlay"
license: "GPL-3.0"
licenseUrl: "https://github.com/zorth64/KeyboardOverlay/blob/main/LICENSE"
download: "https://github.com/zorth64/KeyboardOverlay/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/zorth64/KeyboardOverlay"
  - "https://github.com/zorth64/KeyboardOverlay/blob/main/LICENSE"
  - "https://github.com/zorth64/KeyboardOverlay/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/zorth64/KeyboardOverlay/main/KeyboardOverlay/Assets.xcassets/AppIcon.appiconset/Keyboard%20Overlay-256%402x.png"
    credit: "zorth64"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When you are learning a new language or typing on an unfamiliar layout, Keyboard Overlay floats a transparent keyboard over your screen from the menu bar. You check key positions and modifier combinations as you type, without switching away from your work.

- Supports any keyboard layout standard available on macOS.
- Shows special characters that can be typed by pressing key combinations with modifier keys.
- Uses a configurable keyboard shortcut to hide and show the overlay.
- Stays visible over other apps, including full-screen windows.
- Passes mouse clicks through to windows and controls underneath.

It requires macOS 14 Sonoma or later. You must also grant Accessibility permission under Privacy & Security in System Settings so the app can detect keyboard events. Releases ship as a disk image and a ZIP archive built by GitHub Actions, or you can build the app locally with Xcode.
