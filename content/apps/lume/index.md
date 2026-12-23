---
name: "Lume"
summary: "Native player for Xtream Codes and M3U playlists you supply, with live TV and program guide, movies and series."
category: "Media"
tags:
  - video-player
  - streaming
  - video
alternativeTo:
  - tivimate
repository: "https://github.com/bilipp/Lume"
website: "https://getlume.org"
license: "AGPL-3.0"
licenseUrl: "https://github.com/bilipp/Lume/blob/main/LICENSE"
download: "https://github.com/bilipp/Lume/releases"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
sources:
  - "https://github.com/bilipp/Lume"
  - "https://github.com/bilipp/Lume/blob/main/LICENSE"
  - "https://github.com/bilipp/Lume/releases/tag/v3.0.0"
  - "https://getlume.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/bilipp/Lume/releases/download/v3.0.0/Lume-v3.0.0-macOS-Sideload.zip
    credit: Lume contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lume is a native player for Apple platforms that connects to an Xtream Codes account or imports M3U and M3U8 playlists that you supply. It indexes the catalog locally for browsing and offers live TV with a program guide, catch-up where the provider supports it, a Multi-View grid of up to four channels, and watch progress with optional Trakt, Simkl and MDBList sync. TiviMate offers a guide, catch-up and multiview on Android TV; Lume brings them to the Mac and other Apple devices. Playback can use VLCKit, KSPlayer, AVPlayer, Lume's own beta engine or the optional AetherEngine. The project says it ships with no channels or content of its own.

It suits people who already have an IPTV subscription and want a native Mac interface for it. The macOS sideload build is listed on the project's site as free and fully unlocked; the App Store edition offers the same code with paid Lume Pro features such as the recording server, Chromecast casting and Multi-View.

The Mac build needs macOS 15 or later. The sideload zip is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it in System Settings, Privacy & Security. The code is AGPL-3.0, and the README points to an anti-piracy policy: use it only with streams and providers you are entitled to use.
