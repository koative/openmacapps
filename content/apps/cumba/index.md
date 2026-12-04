---
name: "Cumba"
summary: "Opens a panel under the MacBook notch with a music player, Claude Code and Codex prompts, calendar and other widgets."
category: "Utilities"
tags:
  - notch
  - media-controls
  - widgets
  - coding-agents
  - menu-bar
repository: "https://github.com/LJASP-studio/Cumba"
website: "https://cumbanotch.com"
license: "MIT"
licenseUrl: "https://github.com/LJASP-studio/Cumba/blob/main/LICENSE"
download: "https://github.com/LJASP-studio/Cumba/releases/latest"
macos: "26"
arch: both
notarized: false
freeDownload: true
homebrew: "ljasp-studio/cumba/cumba"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/LJASP-studio/Cumba"
  - "https://github.com/LJASP-studio/Cumba/blob/main/LICENSE"
  - "https://github.com/LJASP-studio/Cumba/releases/tag/v1.5.0"
  - "https://cumbanotch.com"
  - "https://github.com/LJASP-studio/Cumba/blob/main/docs/features.md"
  - "https://github.com/LJASP-studio/homebrew-cumba/blob/main/Casks/cumba.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/LJASP-studio/Cumba/releases/download/v1.5.0/Cumba-v1.5.0.zip
    credit: Cumba contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cumba turns the MacBook notch into a panel. Rest the pointer on the notch and it opens with what is playing, what your coding agents are doing and the widgets you picked; move away and it closes.

The player works with whatever is playing, including Spotify, Music, YouTube in Safari or Chrome and podcasts, with artwork, seeking and controls. Claude Code and Codex show their progress there, and you answer their permission requests with Allow, Deny or In Terminal without leaving your window. By default every kind of request can be allowed from the notch except shell commands.

- Widgets in tabs: a calendar with a Join button, Apple Notes, Reminders, clipboard history, a timer and Pomodoro, weather and a file tray with AirDrop.
- Live activities beside the closed notch for a timer, a working agent, charging, the song, volume and brightness.
- Nine themes plus your own, shared as JSON.
- Clicks pass through to the menu bar, and it works over full-screen apps.

The interface is in English, Spanish, French and Turkish. Weather calls Open-Meteo with a location rounded to about 10 km, and the update check calls GitHub.

Cumba needs macOS 26 or later and is a universal build. It is ad-hoc signed and not notarized, so the first launch has to be allowed in Privacy & Security; a Homebrew tap also installs it.
