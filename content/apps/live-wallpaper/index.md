---
name: "Live Wallpaper"
summary: "Plays animated pixel-art scenes, or your own videos, behind the desktop icons."
category: "Utilities"
tags:
  - wallpaper
  - live-wallpaper
  - video
  - menu-bar
  - desktop
alternativeTo:
  - wallpaper-engine
repository: "https://github.com/jeremiah123-luma/live-wallpaper"
website: "https://github.com/jeremiah123-luma/live-wallpaper"
license: "MIT"
licenseUrl: "https://github.com/jeremiah123-luma/live-wallpaper/blob/main/LICENSE"
download: "https://github.com/jeremiah123-luma/live-wallpaper/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
homebrew: "jeremiah123-luma/tap/live-wallpaper"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/jeremiah123-luma/live-wallpaper"
  - "https://github.com/jeremiah123-luma/live-wallpaper/blob/main/LICENSE"
  - "https://github.com/jeremiah123-luma/live-wallpaper/releases/tag/v2.0.1"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/jeremiah123-luma/live-wallpaper/releases/download/v2.0.1/LiveWallpaper.zip"
    credit: "Jeremiah Sleman"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Open Live Wallpaper and an animated scene starts to loop on every display, behind your icons and windows. The set has eleven pixel-art pictures by the artist Lukyan Art, most of them on Christian themes: Gethsemane, the empty tomb, Mount Athos, the Three Wise Men. A new one comes up every 15 minutes, or at an interval you pick from five minutes to a day.

Everything is in the menu bar icon. You can skip to the next scene, pause, choose one by name or set the app to open at login. Add Your Own Videos opens a folder, and any MP4 or MOV file you put there in H.264 or HEVC joins the rotation.

The app itself is small, but the first launch downloads about 730 MB of 4K clips from the project's GitHub releases. Each file is checked against a known checksum before it plays. The first scene appears as soon as it has arrived, and an interrupted download continues later.

Playback rests when the screen is locked or off, when full-screen apps cover the desktop and in Low Power Mode. It never keeps the display awake.

Wallpaper Engine runs on Windows and draws on a huge library made by its users, with interactive scenes. Live Wallpaper has one artist's set and plays videos only. The code is MIT-licensed, but the pictures are not: they are included with the artist's permission, and you have to ask before you reuse them elsewhere.

Version 2.0.1 is a universal build for macOS 13 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
