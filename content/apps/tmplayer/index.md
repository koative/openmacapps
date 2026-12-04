---
name: "TMPlayer"
summary: "Plays the videos in your own Telegram chats and channels while they are still downloading, with episodes, subtitles and resume."
category: "Media"
tags:
  - video-player
  - telegram
  - streaming
  - video
  - cross-platform
repository: "https://github.com/dracu-lah/TMPlayer"
website: "https://tmplayer.org"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/dracu-lah/TMPlayer/blob/main/LICENSE"
download: "https://github.com/dracu-lah/TMPlayer/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dracu-lah/TMPlayer"
  - "https://github.com/dracu-lah/TMPlayer/blob/main/LICENSE"
  - "https://github.com/dracu-lah/TMPlayer/releases/tag/v1.29.0"
  - "https://github.com/dracu-lah/TMPlayer/blob/main/docs/FEATURES.md"
  - "https://tmplayer.org/download/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dracu-lah/TMPlayer/blob/main/desktop/packaging/icons/tmplayer.icns
    credit: TMPlayer contributors
    license: GPL-3.0-or-later; upstream app icon (player mark from SVG Repo, recoloured), trademarks retained
icon: ./assets/icon.png
---

TMPlayer opens the Telegram account you already have and shows only the playable videos in its chats and channels. Text messages never appear. You sign in by scanning a QR code with Telegram on your phone, or with your number, then tick the chats that hold your videos.

Playback starts within seconds while the file is still arriving, and seeking moves the download to the new point instead of waiting for it. If your connection is slow, a setting fetches the whole video first.

- MKV, MP4, AVI and TS files play, with embedded subtitles, including image-based ones, and switchable audio tracks.
- File names such as `S02E04` group videos into shows, with previous and next controls and the next episode starting by itself.
- Every video remembers where you stopped, and Continue watching lists them.
- The video you watch is cached and cleared when you play the next; downloads you choose to keep go to a separate folder.
- On the desktop, a playing video can dock into a bar or float in a small window on top.

TMPlayer is an unofficial client that talks to Telegram through its official TDLib library with your own account. It does not supply media or find channels for you. The same code runs on Android TV, phones, Windows and Linux.

On the Mac it needs macOS 26 or later and an Apple silicon processor. Version 1.29.0 is not notarized, so the first launch needs Open Anyway in System Settings → Privacy & Security.
