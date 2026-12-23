---
name: "Rewind"
summary: "Saves the last seconds or minutes of a game or screen with a key, from an overlay that also records, trims and takes screenshots."
category: "Media"
tags:
  - screen-recorder
  - screen-recording
  - replay-buffer
  - gaming
  - screenshots
  - cross-platform
alternativeTo:
  - medal
repository: "https://github.com/browneie/Rewind"
website: "https://github.com/browneie/Rewind"
license: "MIT"
licenseUrl: "https://github.com/browneie/Rewind/blob/main/LICENSE"
download: "https://github.com/browneie/Rewind/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/browneie/Rewind"
  - "https://github.com/browneie/Rewind/blob/main/LICENSE"
  - "https://github.com/browneie/Rewind/releases/tag/v2.6.0"
  - "https://medal.tv/"
  - "https://support.medal.tv/support/solutions/articles/48001271455-platform-support-on-medal-tv"
assets:
  - path: ./assets/icon.png
    source: https://github.com/browneie/Rewind/blob/main/docs/icon.png
    credit: Rewind contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rewind keeps a rolling recording of your screen in memory, so you can save a moment after it has happened. Option-F10 writes the last stretch to a file, anywhere from 15 seconds to 20 minutes. Option-Z opens an overlay on top of a fullscreen game, where you play, trim, convert and delete clips or change any setting.

- Pick a display or one app; with an app, only its windows and sound are recorded.
- Video is encoded as H.264 or HEVC on Apple's media engine, at up to 240 frames per second.
- System sound and the microphone share a track or stay separate.
- A game can have its own resolution, frame rate and quality.
- When you close a game, Rewind lists the clips from that session to keep or delete.
- Copying a clip shrinks it first if it is over the upload limit you set.

Medal pairs its clip recorder with cloud backup and share links, and it has no supported Mac app. Rewind has no online side. Clips stay in `~/Movies/Rewind`, and a phone on the same Wi-Fi can watch them if you turn that on.

Two limits are worth knowing. A saved replay can run up to a second longer than you set, and opening the overlay takes focus away, which pauses games such as Minecraft.

Version 2.6.0 is a universal app for Apple silicon and Intel Macs with macOS 15 or later. It carries the developer's own certificate and is not notarized, so the first launch needs Open Anyway in Privacy & Security. A Windows port lives in the same repository.
