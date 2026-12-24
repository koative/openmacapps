---
name: "Sonar"
summary: "Plays local audio files and NetEase Cloud Music with synced lyrics, a menu bar panel, and a notch player."
category: "Media"
tags:
  - music
  - music-player
  - lyrics
  - menu-bar
repository: "https://github.com/can4hou6joeng4/Sonar"
website: "https://github.com/can4hou6joeng4/Sonar"
license: "GPL-3.0"
licenseUrl: "https://github.com/can4hou6joeng4/Sonar/blob/main/LICENSE"
download: "https://github.com/can4hou6joeng4/Sonar/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/can4hou6joeng4/Sonar"
  - "https://github.com/can4hou6joeng4/Sonar/blob/main/LICENSE"
  - "https://github.com/can4hou6joeng4/Sonar/releases/download/v1.0.1/SonarMac.dmg"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/can4hou6joeng4/Sonar/main/Sonar/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png"
    credit: "Sonar contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Point Sonar at a folder of local MP3, FLAC, M4A, or WAV files to play music offline with ID3 metadata and matched LRC synced lyrics. On a Mac, it shares playback and library state between a menu bar panel and a notch player, or a top capsule on displays without a notch. You can organize local playlists, manage a playback queue, adjust playback speed, set a sleep timer, and back up playlists as JSON.

The Mac app connects to NetEase Cloud Music for artist and album browsing, lyrics, and direct playback, while ChKSz provides song search, fallback streaming, and public playlist imports. Other sources such as QQ Music and Kugou are currently disabled, though existing favorites remain marked as unavailable. Playback tries master quality first and steps down through Hi-Res, lossless, 320K, and 128K when needed. The same repository also builds companion iOS and Android apps.

Sonar requires macOS 14 or later and is licensed under GPL-3.0. Its Mac DMG is ad-hoc signed and not notarized, so Gatekeeper may block the first launch until you allow it in Privacy & Security or clear the quarantine attribute. Local playback needs no network or credentials. Online search, covers, lyrics, and streams come from third-party services such as NetEase and ChKSz, and availability depends on those services and valid credentials.
