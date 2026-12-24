---
name: "PairPods"
summary: "Plays your Mac's audio through two or more Bluetooth headphones or speakers at once."
category: "Utilities"
tags:
  - audio
  - bluetooth
  - headphones
  - sharing
  - menu-bar
  - native
repository: https://github.com/wozniakpawel/PairPods
website: https://pairpods.app
license: "MIT"
licenseUrl: https://github.com/wozniakpawel/PairPods/blob/main/LICENSE
download: https://github.com/wozniakpawel/PairPods/releases
macos: "13.5"
arch: both
homebrew: "pairpods"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/wozniakpawel/PairPods
  - https://github.com/wozniakpawel/PairPods/blob/main/LICENSE
  - https://github.com/wozniakpawel/PairPods/releases
  - https://pairpods.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/wozniakpawel/PairPods/main/PairPods/Assets.xcassets/AppIcon.appiconset/icon_1024x1024.png
    credit: "Pawel Wozniak"
    license: "MIT; upstream project asset, trademarks retained"
---

When two people want to listen from one Mac, PairPods routes audio to two or more Bluetooth devices together. Click the menu bar icon, pick your devices, and toggle sharing on. It runs without a Dock icon or main window and works with any Bluetooth audio device macOS supports. Each device shows its volume slider, sample rate, and battery level when reported.

Devices with different native sample rates, such as 44,100 Hz and 48,000 Hz, can sound pitch-shifted or warped on one output. The menu displays each rate so you can spot mismatches and set a master clock device. Two devices of the same model or brand are less likely to conflict.

Auto-reconnect restores dropped devices with a configurable timeout of 5, 10, or 30 seconds, or can be turned off. Running the app requires macOS 13.5 or later on Apple silicon or Intel. Building from source requires macOS 15.0 and Xcode 26 or later.

PairPods also installs via Homebrew cask. It checks for updates automatically with Sparkle no matter how you installed it; turn that off via Automatic Updates.
