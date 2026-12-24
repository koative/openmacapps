---
name: "SpatialAudio"
summary: "Menu bar utility that sends system audio through Apple's HRTFHQ spatial renderer on any headphones, via BlackHole 2ch."
category: "Media"
tags:
  - audio
  - headphones
  - menu-bar
repository: "https://github.com/vladsboev-web/SpatialAudio"
website: "https://github.com/vladsboev-web/SpatialAudio"
license: "MIT"
licenseUrl: "https://github.com/vladsboev-web/SpatialAudio/blob/main/LICENSE"
download: "https://github.com/vladsboev-web/SpatialAudio/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/vladsboev-web/SpatialAudio"
  - "https://github.com/vladsboev-web/SpatialAudio/blob/main/LICENSE"
  - "https://github.com/vladsboev-web/SpatialAudio/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/vladsboev-web/SpatialAudio/main/Resources/AppIcon.png"
    credit: "Vladislav Sboev"
    license: "MIT; upstream app icon, trademarks retained"
---

Plug wired or third-party Bluetooth headphones into your Mac, choose BlackHole 2ch as the sound output, and SpatialAudio routes system audio through Apple's HRTFHQ spatial engine.

- Applies 13-band calibration, dry and wet mixing, and early room reflections in Headphones mode to keep sound outside your head.
- Switches to a Speakers mode with a mid-side shuffler for laptop speakers and close desktop monitors, avoiding double ear filtering.
- Stores profiles per output device, starting new headphones in Headphones mode and new speakers in Speakers mode without changing system volume.
- Recovers the audio engine when Bluetooth headphones or AirPods change format or sample rate, and pauses media during device switches.
- Bypasses processing whenever you select your regular speakers or headphones directly in the macOS Sound menu.

You need BlackHole 2ch installed separately to supply the loopback audio stream. The app is a universal build for Apple silicon and Intel Macs on macOS 13 or later, and volume keys attenuate the audio once inside BlackHole. You can install via the developer's Homebrew tap or compile from source.

On first launch, the README tells you to bypass macOS Gatekeeper with `xattr -cr`. CoreAudio also asks for microphone permission to read BlackHole loopback audio.
