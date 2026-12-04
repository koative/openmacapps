---
name: "Multron Download Manager"
summary: "Downloads files over several connections at once, saves videos from yt-dlp sites and handles torrents, with a browser extension."
category: "Internet"
tags:
  - download-manager
  - downloads
  - bittorrent
  - yt-dlp
  - cross-platform
alternativeTo:
  - internet-download-manager
  - free-download-manager
repository: "https://github.com/Multron-Community/Multron-Download-Manager"
website: "https://github.com/Multron-Community/Multron-Download-Manager"
license: "GPL-3.0"
licenseUrl: "https://github.com/Multron-Community/Multron-Download-Manager/blob/main/LICENSE"
download: "https://github.com/Multron-Community/Multron-Download-Manager/releases/latest"
macos: "11"
arch: both
notarized: false
homebrew: "multron-community/tap/multron-download-manager"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Multron-Community/Multron-Download-Manager"
  - "https://github.com/Multron-Community/Multron-Download-Manager/blob/main/LICENSE"
  - "https://github.com/Multron-Community/Multron-Download-Manager/releases/tag/v1.0.9"
  - "https://github.com/Multron-Community/homebrew-tap/blob/main/Casks/multron-download-manager.rb"
  - https://www.internetdownloadmanager.com/
assets:
  - path: ./assets/icon.png
    source: https://github.com/Multron-Community/Multron-Download-Manager/blob/main/src-tauri/icons/icon.icns
    credit: Multron Download Manager contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Multron Download Manager splits each download into eight connections by default, or up to 64, and writes every range straight into place in the file. When a connection finishes early it takes over part of the slowest range, stalled connections are reopened, and a download resumes after a pause, a crash or a network change. Servers that refuse ranged requests fall back to one stream.

Video links go through yt-dlp, which the app installs and keeps updated along with FFmpeg and Deno. It lists each available quality with its file size before you choose, and saves MP4, MKV, WebM or MOV, or audio alone as MP3, FLAC and other formats. The sites are the ones yt-dlp supports, such as YouTube, Twitch and SoundCloud, and what you download from them is your responsibility.

- A built-in BitTorrent client opens magnet links and torrent files, with file selection, RSS feeds, seeding rules and IP filters.
- Extensions for Chrome, Edge, Brave, Opera, Vivaldi and Firefox take over browser downloads and add a button to videos.
- Finished files can be checked against a SHA-256 sum, and common archives are extracted automatically.
- An optional Multron Cloud service scans finished programs for malware, apart from your antivirus.

The app is built with Tauri. Version 1.0.9 needs macOS 11 or later and comes as separate Apple silicon and Intel disk images. It is ad-hoc signed and not notarized, so macOS asks you to approve the first launch, and later updates install only after their signature checks out. The interface follows the system language and offers 35 languages.

Internet Download Manager offers the same mix of split downloads, browser capture and video saving, but only on Windows.
