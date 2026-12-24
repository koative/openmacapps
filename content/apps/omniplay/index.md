---
name: "OmniPlay (觅影)"
summary: "Poster-wall video player for local disks, NAS and media-server libraries, with TMDB metadata."
category: "Media"
tags:
  - video
  - self-hosted
  - local-first
alternativeTo:
  - infuse
repository: "https://github.com/nandieling/OmniPlay"
website: "https://github.com/nandieling/OmniPlay"
license: "AGPL-3.0"
licenseUrl: "https://github.com/nandieling/OmniPlay/blob/main/LICENSE"
download: "https://github.com/nandieling/OmniPlay/releases/latest"
macos: "14"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nandieling/OmniPlay"
  - "https://github.com/nandieling/OmniPlay/blob/main/LICENSE"
  - "https://github.com/nandieling/OmniPlay/releases/tag/1.10"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/nandieling/OmniPlay/main/OmniPlay%E5%BC%80%E6%BA%90-mac-ARM/OmniPlay/Assets.xcassets/AppIcon.appiconset/1.png"
    credit: "OmniPlay contributors (nandieling)"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
---

Turn local disks, mounted NAS folders, WebDAV shares, and Plex, Emby, or Jellyfin libraries into a browsable poster wall with OmniPlay. You can also skip the library and open videos or Blu-ray ISO files directly from Finder, by dragging them onto the window, or with Command-O. Playback runs through mpv and FFmpeg via MPVKit-GPL, and offline caching saves whole shows, seasons, or single episodes while keeping 1 GiB of spare disk space.

Metadata scraping pulls titles, ratings, posters, and episode stills from TMDB, with Douban supplying ratings and Chinese titles plus short-drama support from Hongguo. You can organize entries by director or cast, switch between Simplified Chinese and English, and choose classic or liquid glass light themes. On macOS, OmniPlay also syncs watch status, ratings, and comments with NeoDB.

OmniPlay requires macOS 14 or later and provides an open-source AGPL-3.0 alternative to Infuse. The repository holds both Apple silicon and Intel Xcode projects, though the latest GitHub release ships only an Apple silicon DMG, and SMB on macOS supports only LAN discovery. Building from source needs GitHub access to fetch a large MPVKit-GPL binary.

WebDAV passwords and NeoDB tokens live in the macOS Keychain. Network requests reach TMDB (using a public source or your own API key), Douban, and NeoDB if enabled, and you can set a reverse proxy gateway when TMDB is blocked.
