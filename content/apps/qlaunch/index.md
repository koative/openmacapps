---
name: "QLaunch"
summary: "Launchpad-style app grid for macOS, drawn with Metal, with pinyin search and smooth page transitions."
category: "Utilities"
tags:
  - launcher
  - customization
  - native
alternativeTo:
  - launchpad
repository: "https://github.com/qzrzz/QLaunch"
website: "https://qzrzz.com/QLaunch/"
license: "GPL-3.0"
licenseUrl: "https://github.com/qzrzz/QLaunch/blob/main/LICENSE"
download: "https://github.com/qzrzz/QLaunch/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/qzrzz/QLaunch"
  - "https://github.com/qzrzz/QLaunch/blob/main/LICENSE"
  - "https://github.com/qzrzz/QLaunch/releases"
  - "https://qzrzz.com/QLaunch/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qzrzz/QLaunch/releases/download/v1.0.29/QLaunch-1.0.29.dmg
    credit: QLaunch contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a full-screen grid of your installed Mac apps from a hotkey or the status bar, replacing the Launchpad view dropped from macOS. QLaunch draws icons with Metal and targets 120 Hz frame rates.

- Renders Display P3 16-bit icons over a blurred desktop wallpaper with transition animations.
- Searches installed apps with pinyin.
- Offers quality-first, performance-first, and low-memory modes that trade icon precision and buffer formats for lower RAM use.
- Keeps only the current page and one page on each side resident in low-memory mode.
- Provides Bun developer scripts to export, validate, and import grid order, folders, and hidden apps as JSON.

Quality-first mode uses more than three times as much memory (baseline not stated), keeping float16 4x supersampled textures for all pages. The README is in Chinese. Building from source requires Xcode, the macOS 14 SDK or later, and Bun.
