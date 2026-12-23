---
name: "GravityNotch"
summary: "Turns the MacBook notch into a panel for music, volume and brightness HUDs, clipboard history, screen OCR and coding agents."
category: "Utilities"
tags:
  - notch
  - media-controls
  - lyrics
  - clipboard
  - ocr
  - coding-agents
alternativeTo:
  - alcove
repository: "https://github.com/adrielakak/GravityNotch"
website: "https://adrielakak.github.io/GravityNotch/"
license: "GPL-3.0"
licenseUrl: "https://github.com/adrielakak/GravityNotch/blob/main/LICENSE"
download: "https://github.com/adrielakak/GravityNotch/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "adrielakak/tap/gravitynotch"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/adrielakak/GravityNotch"
  - "https://github.com/adrielakak/GravityNotch/blob/main/LICENSE"
  - "https://github.com/adrielakak/GravityNotch/releases/tag/gravitynotch-v1.6.2"
  - "https://adrielakak.github.io/GravityNotch/"
  - "https://github.com/adrielakak/homebrew-tap/blob/main/Casks/gravitynotch.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/adrielakak/GravityNotch/releases/download/gravitynotch-v1.6.2/GravityNotch.dmg
    credit: GravityNotch and Boring Notch contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

GravityNotch fills the area around a MacBook's notch with live panels, in the style of the iPhone's Dynamic Island. It started as a fork of Boring Notch and keeps its music player, calendar and file shelf, then adds a good deal on top.

Volume, display brightness, keyboard backlight and Caps Lock changes show as animated HUDs in the notch, on macOS 26 and 27 as well. A music player also appears over the lock screen, with a scrub bar and synced lyrics from LRCLIB or, with Apple Music, its own timed lyrics. A Playing Next view lets you jump ahead in the queue. Alcove concentrates on live activities and HUDs; GravityNotch also carries the tools below.

Other tabs cover:

- a clipboard history with search, pins and color swatches for hex codes;
- text capture, which reads a selected screen region with Apple's Vision framework and copies the text;
- live tracking of Claude Code, Codex and Antigravity sessions, with context use, cache hits and steps read from their local transcripts;
- AirPods battery and connection activity.

The HUDs need Accessibility permission. GravityNotch needs macOS 14 or later, and the 1.6.2 download contains an Apple silicon build. It is not notarized, so the first launch needs Open Anyway in Privacy & Security. Sparkle installs later updates from GitHub.
