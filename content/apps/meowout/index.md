---
name: "MeowOut"
summary: "Menu bar toolkit with clipboard history, TOTP codes, a file dropzone, memos, system stats and a pixel pet."
category: "Utilities"
tags:
  - menu-bar
  - clipboard
  - system-monitor
  - productivity
repository: "https://github.com/huangy7/MeowOut"
website: "https://meow.huangy.top"
license: "MIT"
licenseUrl: "https://github.com/huangy7/MeowOut/blob/main/LICENSE"
download: "https://github.com/huangy7/MeowOut/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/huangy7/MeowOut"
  - "https://github.com/huangy7/MeowOut/blob/main/LICENSE"
  - "https://github.com/huangy7/MeowOut/releases/latest"
  - "https://meow.huangy.top"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/huangy7/MeowOut/main/Sources/MeowOut/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512.png"
    credit: "huangy"
    license: "MIT; upstream app icon, trademarks retained"
---

Keep your clipboard, two-factor codes, and quick notes one click away in the menu bar while a pixel cat, panda, or pika walks beside them. MeowOut captures plain text, rich text, and images in searchable clipboard history with pinning and clearing. It also adds a drag-and-drop file dropzone and Markdown memos with timeline, calendar, and quick-capture views.

The DMG builds are unsigned. macOS requires removing the quarantine attribute with `xattr -cr MeowOut*.dmg` before opening the image. Separate builds ship for Apple silicon (`MeowOut-arm64.dmg`) and Intel (`MeowOut-x86_64.dmg`), and you can also install through Homebrew with `brew install huangy7/tap/meowout`.

Two-factor secrets are encrypted in the macOS Keychain. Another panel covers the hardware. It shows live CPU, memory, network, battery and disk readings, with details per process. You also get keep-awake timers that work with the lid closed and enforce a battery threshold, plus a cleaning mode that locks keyboard or screen input during a countdown.

A long-press radial launcher puts frequent actions under the cursor across configurable rings you switch with the scroll wheel. It adds a floating fund tracker with a privacy mode and profit calculation, and a five-minute fullscreen breathing session that records health statistics.
