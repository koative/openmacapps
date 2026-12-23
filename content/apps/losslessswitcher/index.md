---
name: "LosslessSwitcher"
summary: "Changes the sample rate of your audio device to match the lossless song playing in Apple Music."
category: "Media"
tags:
  - "menu-bar"
  - "audio"
  - "music"
  - "lossless"
repository: "https://github.com/vincentneo/LosslessSwitcher"
website: "https://github.com/vincentneo/LosslessSwitcher"
license: "GPL-3.0"
licenseUrl: "https://github.com/vincentneo/LosslessSwitcher/blob/main/LICENSE"
download: "https://github.com/vincentneo/LosslessSwitcher/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: true
homebrew: "losslessswitcher"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/vincentneo/LosslessSwitcher"
assets:
  - path: ./assets/icon.png
    source: https://github.com/vincentneo/LosslessSwitcher/releases/download/2.0/LosslessSwitcher2.app.zip
    credit: Vincent Neo
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LosslessSwitcher watches what the Apple Music app is playing and sets your output device to the same sample rate. When a 192 kHz track follows a 44.1 kHz one, the DAC or audio interface changes with it. Without it, macOS leaves the device at whatever rate was chosen in Audio MIDI Setup and resamples everything else.

There is little to operate. The app sits in the menu bar, shows the rate it has detected and can display that number next to the clock. It can also follow bit depth, but that makes detection less accurate and is best left off.

Some side effects come with the method:

- Playback may cut out briefly while the device changes rate.
- Frequent checks can use extra battery on a MacBook.
- Your macOS account must be an administrator, because the app reads the system log to learn each song's rate.
- Lossless audio has to be turned on in Apple Music, and the app cannot run in the sandbox.

Version 2.0 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 15 or later. Older systems need the 1.x releases on the same page: version 1.1 runs from macOS 11.4 up to macOS 15.3.1. A beta of version 3 is also there, marked as a pre-release. To start the app at login, add it yourself under Login Items in System Settings.
