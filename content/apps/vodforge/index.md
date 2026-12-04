---
name: "VODForge"
summary: "Saves YouTube videos and playlists as MP4, MP3 or original audio into a searchable library with a built-in player."
category: "Media"
tags:
  - youtube
  - yt-dlp
  - downloads
  - video-converter
  - library
  - cross-platform
alternativeTo:
  - 4k-video-downloader
repository: "https://github.com/SnowfallHD/vodforge"
website: "https://getvodforge.com/"
license: "MIT"
licenseUrl: "https://github.com/SnowfallHD/vodforge/blob/main/LICENSE"
download: "https://github.com/SnowfallHD/vodforge/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/SnowfallHD/vodforge"
  - "https://github.com/SnowfallHD/vodforge/blob/main/LICENSE"
  - "https://github.com/SnowfallHD/vodforge/releases/tag/v0.3.0"
  - "https://getvodforge.com/"
  - "https://www.4kdownload.com/products/videodownloader-42"
assets:
  - path: ./assets/icon.png
    source: https://github.com/SnowfallHD/vodforge/blob/main/assets/VODForge.icns
    credit: Cooper Nusbaum
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

VODForge turns a YouTube link or playlist into files on your Mac. Paste a URL or load a list, pick MP4 video, MP3 audio or the original audio track, set a quality ceiling and choose where to save. For a playlist, the development version lets you tick the entries you want and keeps their original order.

Downloads run through a pinned version of yt-dlp that ships inside the app bundle. Each run shows its steps as they happen, with a technical log one switch away. A Run Deck lists active, queued, stopped, failed and finished runs; quitting mid-download pauses the queue so you can resume it later.

- Library browses saved media by channel, playlist and collection, with private notes, tags and source descriptions kept per item.
- Watch plays anything in the library and picks up where you left off.
- Issues and Recovery lists failed or skipped runs and moved files, and retries them with the settings they used.
- Create video turns a local audio file and a still image into an MP4.
- Export presets range from Everyday compression to a constant-bitrate CTV profile.

4K Video Downloader Plus also saves YouTube videos and playlists in chosen formats. VODForge adds a library and player around the results and its code is MIT-licensed.

Usage analytics are controlled by one setting, and some regions turn them on by default until you decline. With them off, the app still checks GitHub for updates and reads announcements from its website. The Mac release is a Universal disk image of about 550 MB for macOS 15 or later, Developer ID signed and notarized.
