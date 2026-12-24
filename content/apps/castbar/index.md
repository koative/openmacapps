---
name: "Castbar"
summary: "Menu bar remote for Chromecast, Google Home and Nest speakers: playback controls, seek, and per-device volume."
category: "Media"
tags:
  - menu-bar
  - network
  - audio
repository: "https://github.com/itssarthak/castbar"
website: "https://sarthakchhabra.com/castbar/"
license: "MIT"
licenseUrl: "https://github.com/itssarthak/castbar/blob/main/LICENSE"
download: "https://github.com/itssarthak/castbar/releases/latest"
macos: "11"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/itssarthak/castbar"
  - "https://github.com/itssarthak/castbar/blob/main/LICENSE"
  - "https://github.com/itssarthak/castbar/releases/latest"
  - "https://sarthakchhabra.com/castbar/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/itssarthak/castbar/HEAD/castbar/Castbar.icns"
    credit: "Sarthak Chhabra"
    license: "MIT; upstream app icon, trademarks retained"
---

Control Chromecast, Google Home, and Nest speakers or TVs from your Mac menu bar to manage playback and volume without reaching for your phone. It is free, open source under the MIT license, and connects to devices on your local Wi-Fi network.

- Shows artwork, title, seek bar, play/pause, previous/next, stop, and 30-second jumps.
- Lists each Wi-Fi device with a separate volume slider and mute toggle.
- Follows active playback and keeps the playing device at the top.
- Clicking the title jumps to the Chrome tab that is casting.
- Uses Space to play or pause, left and right arrow keys to seek 10 seconds, and supports light and dark mode.

Castbar requires an Apple silicon Mac on macOS 11 or later. Because the app is not signed yet, you have to right-click it and choose Open on first launch. You can install it through Homebrew or build it from source using Python and `py2app`.
