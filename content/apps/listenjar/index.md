---
name: "Listenjar"
summary: "Plays podcasts and YouTube videos as audio, with chapters, a queue and offline podcast downloads."
category: "Media"
tags:
  - podcasts
  - youtube
  - audio-player
  - feeds
  - cross-platform
repository: "https://github.com/listenjar/app"
website: "https://listenjar.com"
license: "MPL-2.0"
licenseUrl: "https://github.com/listenjar/app/blob/master/LICENSE"
download: "https://github.com/listenjar/app/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/listenjar/app"
  - "https://github.com/listenjar/app/blob/master/LICENSE"
  - "https://github.com/listenjar/app/releases/tag/v0.3.33"
  - "https://listenjar.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/listenjar/app/blob/master/packages/desktop/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png
    credit: Listenjar contributors
    license: MPL-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Listenjar plays podcasts and treats a YouTube video like another episode. Search Apple's podcast directory or paste an RSS link to follow a show. Paste a YouTube link and it plays with or without the picture, and the app remembers the exact second you stopped.

- An Up Next queue, chapters, variable speed and a sleep timer that fades out
- Captions you can search
- Podcast downloads for offline listening, with a size limit and automatic clean-up
- Import and export of your subscriptions as an OPML file
- A share extension that sends links from other apps to Listenjar

All podcast features and playing single YouTube videos are free and need no account. Following or queueing whole YouTube channels and playlists takes a paid plan, and so do offline downloads from YouTube. Another paid service turns YouTube playlists into a private podcast feed that any podcast app can open.

The official builds count launches and plays under a random ID, without titles, links or searches. A switch in Settings turns this off, and in the EU and the UK the app asks first. Error reports are sent regardless of that switch, with names and links removed. Small fixes arrive through a service called Shorebird.

Listenjar needs macOS 13 or later. The notarized disk image runs on Apple silicon and Intel, and the app updates itself. There are versions for Windows, Linux, Android and iPhone too. It is an early release, still at version 0.3.
