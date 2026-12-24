---
name: "AudioSync"
summary: "Plays your Mac's sound on AirPlay, Bluetooth and Google Cast speakers at once, kept in sync. Free beta."
category: "Media"
tags:
  - audio
  - music
  - streaming
  - cross-platform
repository: "https://github.com/yassersutojoyo/audiosync"
website: "https://github.com/yassersutojoyo/audiosync"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/yassersutojoyo/audiosync/blob/main/LICENSE"
download: "https://github.com/yassersutojoyo/audiosync/releases"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yassersutojoyo/audiosync"
  - "https://github.com/yassersutojoyo/audiosync/blob/main/LICENSE"
  - "https://github.com/yassersutojoyo/audiosync/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/yassersutojoyo/audiosync/main/AppIcon.icns"
    credit: "Yasser Sutojoyo Kusumo"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Send one soundtrack across rooms without echo. AudioSync captures your Mac's audio once, streams it to network speakers, and delays each local output to match. It runs in the menu bar with a main window and updates itself.

The Mac beta needs Apple silicon and macOS 15 or later. Launching the DMG needs Open Anyway in Privacy & Security, though the install script skips that step. Keep your Mac's output on a local device, not a HomePod.

- Outputs: built-in, headphones, HDMI, USB, and Bluetooth devices, up to 16 AirPlay 2 speakers, and Google Cast speakers or groups.
- Sync: delay local speakers from -2 to +20 seconds, or run Calibrate with Microphone to measure each speaker with a sweep.
- Sources: all system audio, chosen apps, excluded apps, or an input; apps using the microphone stay out of whole-system streams.
- Controls: per-speaker and master volume, 10-band EQ, zones, presets, and optional auto-disconnect for AirPlay and Cast after 1 to 240 silent minutes.

Google Cast plays one speaker or group at a time without a shared clock, so you set its offset by ear once. Several Bluetooth outputs share one radio with Wi-Fi and may stutter. When another device takes over an AirPlay or Cast speaker, AudioSync releases it. The Web Remote uses plain HTTP, so keep it off shared networks.
