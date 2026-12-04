---
name: "Shatl"
summary: "Downloads torrents and magnet links on Apple silicon Macs, letting you pick the files before a download begins."
category: "Internet"
tags:
  - bittorrent
  - downloads
  - p2p
alternativeTo:
  - utorrent
repository: "https://github.com/mamontov-design/Shatl"
website: "https://mamontov-design.github.io/Shatl/"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/mamontov-design/Shatl/blob/main/LICENSE"
download: "https://github.com/mamontov-design/Shatl/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/mamontov-design/Shatl"
  - "https://github.com/mamontov-design/Shatl/blob/main/LICENSE"
  - "https://github.com/mamontov-design/Shatl/releases/tag/v1.0.6"
  - "https://mamontov-design.github.io/Shatl/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mamontov-design/Shatl/releases/download/v1.0.6/Shatl.dmg
    credit: Shatl contributors
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Shatl downloads torrents. Open a .torrent file or a magnet link and it lists the contents first, so you tick only the files you want and choose where they go before anything starts.

The engine is libtorrent, but its settings stay hidden. Three presets named Halo, Orbit and Nova set how hard Shatl pushes, and the list switches between a simple view and detailed figures. A torrent can carry an alias you choose, with the original name kept alongside. Downloads that need attention come back with the session when you reopen the app.

The interface uses SwiftUI and Liquid Glass, follows the system accent colour, sends notifications and respects Reduce Motion. It is available in English, German, Spanish, French, Russian, Japanese and Simplified Chinese.

µTorrent covers the same ground with a long list of features and settings on screen. Shatl keeps to choosing files, a preset and progress, and runs only on current Macs.

Shatl needs macOS 26 or later on an Apple silicon Mac. The download is ad-hoc signed and not notarized, so the first launch must be allowed under Privacy & Security; later updates arrive inside the app through Sparkle. The license is GPL-3.0-only.
