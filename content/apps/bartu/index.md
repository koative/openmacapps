---
name: "Bartu"
summary: "Shows notifications, music, timers, files and coding-agent status in an animated island around the notch."
category: "Utilities"
tags:
  - notch
  - notifications
  - media-controls
  - clipboard-manager
  - widgets
  - coding-agents
  - battery
alternativeTo:
  - alcove
repository: "https://github.com/bvrtu/bartu"
website: "https://github.com/bvrtu/bartu"
license: "MIT"
licenseUrl: "https://github.com/bvrtu/bartu/blob/main/LICENSE"
download: "https://github.com/bvrtu/bartu/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "bvrtu/tap/bartu"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/bvrtu/bartu"
  - "https://github.com/bvrtu/bartu/blob/main/LICENSE"
  - "https://github.com/bvrtu/bartu/releases/tag/v1.3.1"
  - "https://github.com/bvrtu/bartu/blob/main/docs/NETWORK_SERVICE_AUDIT.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/bvrtu/bartu/blob/main/Bartu/Assets.xcassets/AppIcon.appiconset/icon_512.png
    credit: Bartu contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Bartu moves your Mac's notifications into the notch. A banner that would appear in the corner, including one mirrored from your iPhone, unfolds from the top of the screen instead, grouped by sender.

The same island handles short-lived events. It shows volume, brightness, charging, AirPods battery, downloads, timers and calendar reminders with a button to join. Music from any player has controls and an optional visualizer. Claude Code and Codex can report when they are working, done or waiting, and any script can post its own activity.

Click the notch for a dashboard:

- a file shelf with Quick Look and AirDrop
- clipboard history with search, boards and pins
- weather, calendar, reminders and system load
- tools for screenshots, reading text from the screen, translation and dictation

Alcove needs macOS 15 as well and adds lock screen widgets, which Bartu does not have. In return, Bartu includes the clipboard history, the tools and the agent status, plus a dozen themes that range from plain black to a retro monitor.

Reading notification banners requires the Accessibility permission, which also lets an app watch and control others. Everything else is requested when you first use it. Notification text is kept only while it is shown. Clipboard history stays in memory unless you choose to save it, with encryption as an option.

Macs without a notch get a floating pill. Do not run a second notch app beside it, since both draw in the same spot. Version 1.3.1 is a universal build, notarized by Apple, for macOS 15 or later.
