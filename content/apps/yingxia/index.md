---
name: "Yingxia"
summary: "Plays TVBox subscriptions and M3U playlists, with live channels, on-demand catalogs and one search across every source."
category: "Media"
tags:
  - video-player
  - streaming
  - cloud-storage
  - cross-platform
alternativeTo:
  - tivimate
repository: "https://github.com/jo32/tvbox-silicon"
website: "https://yingxia.getmegaportal.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/jo32/tvbox-silicon/blob/main/LICENSE"
download: "https://yingxia.getmegaportal.com"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jo32/tvbox-silicon"
  - "https://github.com/jo32/tvbox-silicon/blob/main/LICENSE"
  - "https://yingxia.getmegaportal.com"
  - "https://yingxia.getmegaportal.com/releases.json"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jo32/tvbox-silicon/blob/main/Config/macOS/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png
    credit: "Yingxia contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Yingxia plays TVBox subscriptions, which are JSON lists of video sources, on the Mac as well as on iPhone, iPad and Apple TV. You import one or more subscription URLs, and Yingxia merges them into a single list of sources, each with its own shelf of categories and pages. One search runs across every source at once, and results appear as they arrive.

The app ships with no content. What it plays depends entirely on the subscriptions and playlists you add. TiviMate, an Android TV player, reads M3U, Xtream Codes and Stalker sources; Yingxia reads TVBox subscriptions, with M3U or TXT lists for live channels.

- Live TV comes from M3U or TXT playlists, browsed by group like a guide.
- Cloud Files plays video and music from Quark and UC drives and from AList or OpenList servers.
- Play On hands the current video to Yingxia on an Apple TV or another Mac, at the same spot.
- Episodes and films can be downloaded for offline viewing.
- Source plugins run on the device, including JSON, JavaScript and JAR ones, and Python ones on the Mac.

Playback uses AVPlayer, with Picture in Picture and a separate player window on the Mac. The interface follows the system language in English, Japanese, Korean, and Simplified and Traditional Chinese. Anonymous error reports are sent unless you turn them off. The Mac app needs macOS 15, comes as separate Apple silicon and Intel downloads from the project's site, and updates itself. Version 1.8.40 is notarized.
