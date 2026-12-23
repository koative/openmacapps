---
name: "Dōkutsu"
summary: "Turns the notch into a panel for music, files, clipboard, timers, notes and Claude Code requests."
category: "Utilities"
tags:
  - "notch"
  - "media-controls"
  - "clipboard"
  - "timer"
  - "claude-code"
alternativeTo:
  - "notchnook"
  - "alcove"
repository: "https://github.com/kav-sw19/dokutsu"
website: "https://kav-sw19.github.io/dokutsu/"
license: "MIT"
licenseUrl: "https://github.com/kav-sw19/dokutsu/blob/main/LICENSE"
download: "https://github.com/kav-sw19/dokutsu/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: false
homebrew: "kav-sw19/tap/dokutsu"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/kav-sw19/dokutsu"
  - "https://github.com/kav-sw19/dokutsu/releases/tag/v0.9.3"
  - "https://kav-sw19.github.io/dokutsu/"
  - "https://github.com/kav-sw19/dokutsu/blob/main/README.md"
  - "https://github.com/kav-sw19/dokutsu/blob/main/docs/Guide.md"
  - "https://github.com/kav-sw19/dokutsu/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/kav-sw19/dokutsu/blob/main/Resources/Brand/icon-1024.png", "credit": "Dōkutsu contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Hover over the notch and Dōkutsu opens a panel with the current song, its synced lyrics and a scrubber. Drop a file there, switch apps and drag it out again. On a Mac without a notch, a small island appears at the top of the screen instead.

Three starting sets decide how much you see. Minimal keeps music and a few indicators, Everyday adds common tools, and Everything turns on the rest.

- The clipboard page holds your last 20 copies, and you can pin the ones you reuse.
- Timer, Pomodoro and stopwatch stay visible while the panel is closed.
- Notes and a to-do list save as you type.
- The next meeting shows a join button.
- Volume and brightness changes appear in the notch.
- One button mutes the microphone for every app.

NotchNook and Alcove are the closed-source apps in this corner. Dōkutsu adds a developer side to the same idea: approve or deny a Claude Code request from the notch, or use `notchctl` to show the progress of a script.

Some details to know first. Lyrics come from LRCLIB, which receives the names of the songs you play. Reading the current track uses a private macOS interface that an update could break. Intel support is included but has not been tested on real hardware.

The app is self-signed and not notarized. After the first attempt to open it, choose Open Anyway in Privacy & Security. It needs macOS 14 or later, checks for updates daily and was called Isola until recently.
