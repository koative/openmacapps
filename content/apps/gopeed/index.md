---
name: "Gopeed"
summary: "Downloads files over HTTP, FTP, BitTorrent, magnet and ed2k links, with a queue, categories and browser extensions."
category: "Internet"
tags:
  - download-manager
  - downloads
  - bittorrent
  - extensions
  - automation
  - cross-platform
alternativeTo:
  - free-download-manager
  - internet-download-manager
repository: https://github.com/GopeedLab/gopeed
website: https://gopeed.com
license: "GPL-3.0"
licenseUrl: https://github.com/GopeedLab/gopeed/blob/main/LICENSE
download: https://github.com/GopeedLab/gopeed/releases/latest
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/GopeedLab/gopeed
  - https://github.com/GopeedLab/gopeed/blob/main/LICENSE
  - https://github.com/GopeedLab/gopeed/releases/tag/v2.0.0
  - https://gopeed.com
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/GopeedLab/gopeed/releases/download/v2.0.0/Gopeed-v2.0.0-macos-arm64.dmg
    credit: Gopeed contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Gopeed collects downloads in one queue, whatever kind of link they start from. It accepts ordinary web addresses, FTP files and folders, torrents, magnet links and ed2k links, and it joins the pieces of an HLS stream into one playable file.

- Web files are fetched over several connections at once. Tasks can be paused, resumed and retried, and they survive a restart.
- Torrents can be limited to the files you pick, with rules that stop seeding after a set ratio or time.
- Extensions for Chrome, Edge and Firefox hand browser downloads to the app.
- JavaScript extensions from the project's store add sources such as YouTube, Hugging Face and MediaFire.
- Archives can be unpacked automatically, and a script or webhook can run after each download.

Free Download Manager covers a similar mix of web files and torrents, but its current versions come without source code. Internet Download Manager runs on Windows only. Gopeed also has versions for Windows, Linux, Android and iOS, and it can run on a server as a web app or in Docker.

A REST API, a command-line tool and an MCP endpoint let scripts or AI agents add and manage tasks. Many of the extensions in the store are written by the community and not by the project itself.

Each disk image holds a universal build for Apple silicon and Intel, and macOS 13 is the minimum. Version 2.0.0 is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it under Privacy & Security in System Settings.
