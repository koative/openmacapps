---
name: "Copperlight"
summary: "Free, open source keyboard launcher for apps, files, math, clipboard history and window moves; a Spotlight alternative."
category: "Utilities"
tags:
  - launcher
  - search
  - keyboard-shortcuts
  - spotlight
alternativeTo:
  - alfred
  - spotlight
repository: "https://github.com/robsonpbr/copperlight"
website: "https://copperlight.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/robsonpbr/copperlight/blob/main/LICENSE"
download: "https://github.com/robsonpbr/copperlight/releases"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/robsonpbr/copperlight"
  - "https://github.com/robsonpbr/copperlight/blob/main/LICENSE"
  - "https://github.com/robsonpbr/copperlight/releases"
  - "https://copperlight.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/robsonpbr/copperlight/releases/download/v0.16/Copperlight.zip
    credit: Copperlight contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hit Option-Space anywhere to open one search field for apps, files, math, and commands. Unlike Spotlight, Copperlight is open-source software under the GPL-3.0 license. It ranks frequent picks higher, turns tool names into chips when you press Tab, and places actions like window moves behind a colon prefix.

Opening the launcher surfaces upcoming calls, due reminders, running timers, and apps you typically open at that hour. Settings live in one plain-text file you can track in git, alongside your own snippets, quicklinks, and scripts.

- Clipboard history searches text and images without recording passwords; floating Markdown notes save as you type.
- Built-in tools cover percentages, units, dates, live currency rates, JSON formatting, colors, and QR codes.
- Calendar views, reminders, contacts, browser tabs, open ports, and processes stay searchable in one place.
- On-screen text capture reads dragged areas locally, and on-device translation works on macOS 26.

Copperlight requires macOS 15 or later on Apple silicon or Intel. It has no account, telemetry, or AI service, and keeps data like contacts on your Mac. Some tools contact outside services when used: stocks query Yahoo Finance, weather uses Open-Meteo, and the speed test hits Apple's servers through macOS. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.
