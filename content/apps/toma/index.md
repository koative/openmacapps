---
name: "Toma"
summary: "Menu bar tool that records a chosen part of the screen to MP4, HEVC or GIF, with no account or editor."
category: "Media"
tags:
  - screen-recording
  - gif
  - video
  - menu-bar
repository: "https://github.com/felipebasurto/toma"
website: "https://toma.felipebasurto.com"
license: "MIT"
licenseUrl: "https://github.com/felipebasurto/toma/blob/main/LICENSE"
download: "https://github.com/felipebasurto/toma/releases/latest"
macos: "15.3"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/felipebasurto/toma"
  - "https://github.com/felipebasurto/toma/blob/main/LICENSE"
  - "https://github.com/felipebasurto/toma/releases/latest"
  - "https://toma.felipebasurto.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/felipebasurto/toma/releases/latest/download/Toma.dmg"
    credit: "Felipe Basurto"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Option-Shift-Command-4, drag over part of your screen, and release to start recording immediately. Toma saves short clips as MP4, HEVC, or GIF with no settings window, no account, and no editor.

Stop recording with the same shortcut or the menu bar timer. A thumbnail appears in the bottom-right corner. After 6 seconds it auto-saves in your last format, or you can click the thumbnail to preview with sound, copy it, drag it to another app, or discard it.

- Encodes MP4 and HEVC in hardware while recording. When the video engine lags, it records only MP4 live, makes HEVC and GIF at save time, and may use a steady 30 fps.
- Caps capture dimensions at 4096 pixels, the maximum the H.264 hardware encoder accepts.
- Records GIFs with a custom screen encoder in Sharp (full resolution, 20 fps) or Light (640 px, 15 fps) mode.
- Menu options set the output folder, audio source (none, Mac audio, or Mac plus microphone), launch at login, and an optional area-confirmation step.

Toma runs on macOS 15.3 or later as a universal build for Apple silicon and Intel, in English or Spanish. Toma is signed and notarized. You must grant Screen Recording permission and reopen it before the first capture. The README states there are no analytics and clipboard copies are deleted after a day. It also says Toma checks GitHub for new versions once a day, which conflicts with its claim of no internet connection.
