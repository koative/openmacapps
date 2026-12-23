---
name: "Torravia"
summary: "Downloads and seeds torrents, with a built-in search of Academic Torrents, RSS rules and control from a browser."
category: "Internet"
tags:
  - bittorrent
  - downloads
  - feeds
  - search
  - remote-control
alternativeTo:
  - utorrent
repository: "https://github.com/Torravia/Torravia"
website: "https://torravia.com"
license: "MIT"
licenseUrl: "https://github.com/Torravia/Torravia/blob/main/LICENSE"
download: "https://github.com/Torravia/Torravia/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Torravia/Torravia"
  - "https://github.com/Torravia/Torravia/blob/main/LICENSE"
  - "https://github.com/Torravia/Torravia/releases/tag/v1.0.18"
  - "https://torravia.com"
  - "https://github.com/Torravia/Torravia/blob/main/docs/search-providers.md"
  - "https://torravia.com/privacy/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Torravia/Torravia/blob/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_256@2x.png
    credit: Torravia contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drop a `.torrent` file or a magnet link on Torravia's window and it starts downloading. You can pause and resume transfers, limit the speed, and set a ratio or time after which seeding stops.

A search page is part of the app. It looks through Academic Torrents, a collection of research datasets and course material, and that is the only source included. More search providers come from a separate community catalog, where each one stays off until you approve it.

Those extra providers deserve care. They are Python programs that make their own network requests, and they need Python 3 on your Mac. Torravia pins each to a known version and asks again when the code changes.

- RSS rules pick up new torrents from a feed.
- You can create a torrent from your own files, or seed something you already have.
- A page in your browser can control the app, with a password. It is off by default, and the app has to stay open.

Compared with µTorrent, Torravia has published source and a universal Mac app, but no player for watching a file while it downloads. The transfers themselves use libtorrent, the library behind qBittorrent.

BitTorrent shares your IP address with trackers and with everyone in the same swarm, and Torravia does not hide it.

Version 1.0.18 runs on Apple silicon and Intel with macOS 14 or later. It is sandboxed, notarized by Apple and signed by Nexus Logic LLC. Updates are offered inside the app, once a day at most, and installed after you agree.
