---
name: "Rayburst"
summary: "A download manager for HTTP, BitTorrent, magnet, ED2K and streaming-media tasks, built on a maintained aria2 fork."
category: "Internet"
tags:
  - download-manager
  - bittorrent
  - downloads
  - cross-platform
repository: https://github.com/AnInsomniacy/rayburst
website: https://rayburst.pages.dev
license: "MIT"
licenseUrl: https://github.com/AnInsomniacy/rayburst/blob/main/LICENSE
download: https://github.com/AnInsomniacy/rayburst/releases
macos: "11"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/AnInsomniacy/rayburst
  - https://github.com/AnInsomniacy/rayburst/blob/main/LICENSE
  - https://github.com/AnInsomniacy/rayburst/releases
  - https://github.com/AnInsomniacy/rayburst/blob/main/README.md
  - https://github.com/AnInsomniacy/rayburst/blob/main/docs/PRIVACY.md
  - https://github.com/AnInsomniacy/rayburst/blob/main/docs/MEDIA.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/AnInsomniacy/rayburst/main/src-tauri/icons/128x128%402x.png
    credit: "AnInsomniacy and Rayburst contributors"
    license: "MIT repository asset; Rayburst name and logo retained by the project"
---

Paste a link, magnet address or `.torrent` file into Rayburst and it queues the download. It takes HTTP, HTTPS, SFTP, ED2K and BitTorrent tasks, and it can record HLS and DASH streams to MP4 or MKV. The engine is Aria2 Next, the project's own fork of aria2.

- Pick individual files inside a torrent, with DHT, peer exchange and encryption controls.
- Set upload and download limits per task or globally, scheduled by day and hour.
- Choose video, audio and subtitle tracks before a stream is saved. DRM-protected media is out of scope.
- Calculate a SHA-256, SHA-1 or MD5 checksum for a finished file.
- Hand downloads over from the browser with the Rayburst Connect extension, which can forward cookies and referrers.

Rayburst was called Motrix Next before. Settings, tasks and history from that app are not imported, so remove it first and keep your downloaded files. The original Motrix is listed separately.

It needs macOS 11 or later with Safari 16.2 or later, and there are separate disk images for Apple silicon and Intel. The Mac builds are ad-hoc signed and not notarized. If macOS calls the app damaged, the README's fix is to remove the quarantine attribute in Terminal, and to repeat that after each upgrade.

The privacy policy states that there is no telemetry or account. By default the app checks GitHub for updates and refreshes BitTorrent tracker lists from community URLs; both can be turned off.
