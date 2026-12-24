---
name: "Hardly Working"
summary: "Nudges the cursor one pixel after a set idle delay to keep chat status active, pausing sleep and auto-lock."
category: "Utilities"
tags:
  - menu-bar
  - keep-awake
  - presence
  - automation
repository: "https://github.com/Blazmad/hardly-working"
website: "https://blazmad.github.io/hardly-working/"
license: "MIT"
licenseUrl: "https://github.com/Blazmad/hardly-working/blob/main/LICENSE"
download: "https://github.com/Blazmad/hardly-working/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Blazmad/hardly-working"
  - "https://github.com/Blazmad/hardly-working/blob/main/LICENSE"
  - "https://github.com/Blazmad/hardly-working/releases"
  - "https://blazmad.github.io/hardly-working/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Blazmad/hardly-working/main/Sources/Assets.xcassets/AppIcon.appiconset/icon_512.png"
    credit: "Blazmad"
    license: "MIT; upstream app icon, trademarks retained"
---

When you step away from your desk and do not want Teams, Slack, or Discord to flip your status to away, Hardly Working nudges the cursor for you. Every 20 seconds it reads the macOS idle timer. Once idle time passes your chosen threshold of 2, 3, 4, 5, or 10 minutes, it shifts the pointer one pixel and returns it without clicking.

Because macOS uses that same idle timer for power and security, keeping the app active stops both automatic sleep and automatic screen locking. On a work machine, lock your session yourself with Ctrl-Cmd-Q or a hot corner, or turn Active off when you leave.

After each nudge, the app checks that the idle timer actually reset. Two missed resets in a row turn the menu bar cup icon into an alert triangle. Toggling Active off and back on will not clear the warning; only a working nudge or resetting the Accessibility grant clears it. Launch at login is optional and off by default.

Hardly Working requires macOS 14 or later, is Developer ID signed and notarized, and also installs through Homebrew. On first launch it starts in alert state without prompting for permission. Click the icon and choose Open Accessibility Settings to grant Accessibility, or macOS blocks all synthetic cursor moves.
