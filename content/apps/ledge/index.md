---
name: "Ledge"
summary: "Turns a MacBook notch into a live status area for music, timers, meetings, weather, notes, and Keep Awake."
category: "Utilities"
tags:
  - notch
  - menu-bar
  - widgets
alternativeTo:
  - notchnook
  - alcove
repository: "https://github.com/egemertbalcik/Ledge"
website: "https://ledgeapp.dev"
license: "GPL-3.0"
licenseUrl: "https://github.com/egemertbalcik/Ledge/blob/main/LICENSE"
download: "https://github.com/egemertbalcik/Ledge/releases/latest"
macos: "15"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/egemertbalcik/Ledge"
  - "https://github.com/egemertbalcik/Ledge/blob/main/LICENSE"
  - "https://github.com/egemertbalcik/Ledge/releases"
  - "https://ledgeapp.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/egemertbalcik/Ledge/releases/download/v1.3.1/Ledge-1.3.1.dmg
    credit: Ledge contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glance up at your MacBook notch to check now playing, a focus timer, or your next meeting without filling the menu bar. Ledge has no Dock icon and stays quiet when idle, giving access to controls, weather, notes, and a file shelf. Unlike NotchNook, it is free and open source under GPL-3.0.

You can switch off any module individually, and Ledge stays out of screenshots and screen shares unless you opt in. Launch it from Finder so macOS attaches permissions to the app instead of a terminal. Sparkle handles updates.

- Control Music, Spotify, or browser audio with cover art, scrubbing, and AirPods output switching.
- Preview your camera on the Join button before a meeting, or keep plain-file notes.
- Keep the Mac awake with the lid shut via an optional root helper using a 90-second lease.
- Turn JSON files in `~/Library/Application Support/Ledge/Feeds/` into cards; Ledge only reads them, and Feeds is off by default.

Ledge needs a notched MacBook and draws only on the built-in display, targeting macOS 15 or later per the README. It is signed, notarized, and unsandboxed, using three private frameworks (`DisplayServices`, `CoreBrightness`, and `MediaRemote` via `/usr/bin/perl`), so macOS updates can break features. No account, telemetry, or recording occurs. Only weather (Open-Meteo), place names (Apple), cover art, and update checks go online.
