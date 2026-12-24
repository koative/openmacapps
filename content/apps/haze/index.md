---
name: "Haze"
summary: "Animated Metal gradient wallpapers, live wallpapers and a matching screensaver for macOS."
category: "Design"
tags:
  - wallpaper
  - screensaver
  - animation
  - native
repository: "https://github.com/adrbn/haze"
website: "https://github.com/adrbn/haze"
license: "GPL-3.0"
licenseUrl: "https://github.com/adrbn/haze/blob/main/LICENSE"
download: "https://github.com/adrbn/haze/releases/latest"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/adrbn/haze"
  - "https://github.com/adrbn/haze/blob/main/LICENSE"
  - "https://github.com/adrbn/haze/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/adrbn/haze/main/Sources/Haze/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "Haze contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Replace a static desktop with looping H.264 or HEVC videos, animated GIFs, still images, or live Metal gradients, paired with a matching screensaver. You pick, pause, and adjust speed from a menu bar panel without a Dock icon, and open the full window to edit gradient palettes, speed, blur, and grain live. Optionally, Haze writes a still frame as the system wallpaper so Mission Control and the lock screen match.

Haze requires macOS 15 or later and is built and tested on macOS 26 and 27 on Apple silicon. It is non-sandboxed because desktop windows and screensaver installation conflict with the App Store sandbox. Prebuilt releases from v0.1.4 onward are Developer ID signed, notarized, and update through Sparkle. Self-built copies are ad hoc signed by default unless you provide a Developer ID; ad hoc builds cannot auto-update and trigger Gatekeeper on first launch.

To save power, rendering pauses when the desktop is fully covered, the display sleeps, the screen locks, or optionally on battery and Low Power Mode. You can hide the menu bar icon and bring it back by reopening the app. The screensaver is installed separately from inside Haze into your user Screen Savers folder and reads the same local library.

Library data stays in Application Support. Haze Remote, an optional iPhone companion, is enabled by default on port 52627 over plain HTTP with a bearer token. Use it only on a trusted LAN or tailnet, and revoke paired phones in Settings.
