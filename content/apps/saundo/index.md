---
name: "saundo"
summary: "Streams everything your Mac plays, or chosen apps, to HomePods, Apple TVs and other AirPlay 2 receivers from the menu bar."
category: "Media"
tags:
  - audio
  - streaming
  - menu-bar
  - cross-platform
repository: "https://github.com/4202217/saundo"
website: "https://4202217.github.io/saundo/"
license: "GPL-3.0"
licenseUrl: "https://github.com/4202217/saundo/blob/main/LICENSE"
download: "https://github.com/4202217/saundo/releases/latest"
macos: "14.4"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/4202217/saundo"
  - "https://github.com/4202217/saundo/blob/main/LICENSE"
  - "https://github.com/4202217/saundo/releases/latest"
  - "https://4202217.github.io/saundo/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/4202217/saundo/blob/main/resources/icon.png
    credit: saundo contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

saundo sends your Mac's sound to AirPlay 2 speakers. Click its menu bar icon, pick a HomePod, Apple TV or Mac receiver, and whatever the Mac plays follows, with the volume slider driving the receiver's own volume. On macOS it captures audio through a Core Audio process tap, either the whole system or one or more selected apps.

Audio goes out as uncompressed ALAC at 44.1 kHz, timed against the receiver's clock, so a HomePod stereo pair plays in step.

- One capture can play on several receivers at once, each with its own volume and channel.
- Two receivers of any model can be linked into a software stereo pair.
- Latency can be 200 ms, 1.5 s, 2 s or a custom value, changed while playing.
- The local output can be muted while streaming and restored afterwards.
- A HomePod's top light can follow the album cover or a color template.

It is audio only, with no screen mirroring. Receivers that require Apple's FairPlay, such as some TVs, are detected and refused instead of connecting silently. The interface is in English and Simplified Chinese. The Mac build needs Apple silicon and macOS 14.4 or later, and it is ad-hoc signed, so the first launch needs Open Anyway in Privacy and Security settings. A Windows version captures audio through WASAPI loopback.
