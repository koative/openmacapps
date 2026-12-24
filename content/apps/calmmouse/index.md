---
name: "CalmMouse"
summary: "Stops Magic Mouse scrolling while you click, so the page holds still under the cursor, with per-app rules."
category: "Utilities"
tags:
  - mouse
  - menu-bar
  - accessibility
repository: "https://github.com/Malik1942/CalmMouse"
website: "https://calmmouse.malikzhang.com"
license: "MIT"
licenseUrl: "https://github.com/Malik1942/CalmMouse/blob/main/LICENSE"
download: "https://github.com/Malik1942/CalmMouse/releases/latest"
arch: both
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Malik1942/CalmMouse"
  - "https://github.com/Malik1942/CalmMouse/blob/main/LICENSE"
  - "https://github.com/Malik1942/CalmMouse/releases"
  - "https://calmmouse.malikzhang.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Malik1942/CalmMouse/main/Resources/AppIcon.icns"
    credit: "MalikZ"
    license: "MIT; upstream app icon (converted from .icns, resized), trademarks retained"
---

When a Magic Mouse click pans a canvas or picks the wrong spreadsheet cell, CalmMouse swallows the scroll while the button is down. It adds a 200 ms default grace period, a dead zone, axis lock, and Magic Mouse-only momentum and direction switches. Per-app rules, modifier-plus-scroll shortcuts, optional tap-to-click, and Double Tap Drag are also included, and your trackpad is never touched.

CalmMouse requires macOS 13 or later on Apple silicon or Intel, plus Accessibility permission. It reads touches through the private MultitouchSupport framework and identifies devices with undocumented `CGEventField(87)`. Both depend on internals Apple does not document. The release build is signed and notarized.

Separate opt-in controls add smooth scrolling and reversed direction for wheel mice, plus game-controller pointer mode over USB, Bluetooth, or 2.4G receivers. PS5 and PS4 touchpads work like laptop trackpads, and controller mode pauses while a game is in front. Most settings are `defaults` keys, while wheel-mouse settings are set per device in Settings; CalmMouse also includes a `--status` CLI and low-battery warnings.

CalmMouse never sees keystrokes and stores only its settings. Its only network request checks GitHub Releases twice a day for signed, in-app updates.
