---
name: "Plexo"
summary: "Downloads one file over several internet connections at once, such as Wi-Fi and a phone, and handles torrents too."
category: "Internet"
tags:
  - "download-manager"
  - "bittorrent"
  - "network"
  - "cross-platform"
alternativeTo:
  - "internet-download-manager"
  - "free-download-manager"
repository: "https://github.com/anmolkapil/plexo"
website: "https://getplexo.app/"
license: "MIT"
licenseUrl: "https://github.com/anmolkapil/plexo/blob/main/LICENSE"
download: "https://github.com/anmolkapil/plexo/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/anmolkapil/plexo"
  - "https://getplexo.app/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/anmolkapil/plexo/releases/download/v1.0.0/plexo-1.0.0-arm64.dmg
    credit: Anmol Kapil
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Plexo splits a download across every internet connection your computer has. With home Wi-Fi and a phone on USB, each fetches different parts of the same file, and the faster one takes more of them. A view shows the speed and progress of every network, and you can add or drop one halfway through.

Internet Download Manager and Free Download Manager also fetch a file in several parts. What Plexo adds is the second and third network.

The gain depends on your setup. Two networks help only when each has its own line to the internet. Wi-Fi and Ethernet from the same router share one, so nothing gets faster. Servers that do not allow partial downloads fall back to a single stream.

- Direct links, magnet links, torrent files and Usenet NZB files are accepted.
- Extensions for Chrome and Firefox pass downloads on, including ones behind a login.
- Speed limits and data allowances can be set for each network, which matters on a phone plan.
- Paused downloads resume after a restart, and an expired link can be replaced without starting over.

Usenet needs your own news server account, and Plexo does not repair or unpack what it fetches. An Android phone connected by USB is not recognized by macOS without TetherKit, another open-source app. An iPhone needs "Disable unless needed" turned off in Network settings.

Separate builds for Apple silicon and Intel are notarized and need macOS 13 or later. Plexo is built with Electron and also runs on Windows and Linux.
