---
name: "Photon"
summary: "Menu bar screenshots, markup and screen recordings with a frozen-screen capture mode, written in Rust."
category: "Utilities"
tags:
  - screenshots
  - screen-recording
  - annotation
  - native
alternativeTo:
  - cleanshot
repository: "https://github.com/piedol/photon"
website: "https://www.piedol.top/photon/"
license: "GPL-3.0"
licenseUrl: "https://github.com/piedol/photon/blob/main/LICENSE"
download: "https://github.com/piedol/photon/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/piedol/photon"
  - "https://github.com/piedol/photon/blob/main/LICENSE"
  - "https://github.com/piedol/photon/releases"
  - "https://www.piedol.top/photon/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/piedol/photon/main/assets/AppIcon.icns"
    credit: "Photon project (piedol)"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Capture a region, a single window, or the full screen while everything freezes in place, then annotate and copy it. Markup tools include pen, line, arrow, shapes, highlighter, text, numbered steps, and pixelate for hiding passwords or emails. Shift-Cmd-0 records a region, window, or screen at 60 fps in H.264 or HEVC, with options to trim or export a looping GIF.

Photon requires macOS 15 or later on Apple silicon (M1 or newer) and asks for Screen & System Audio Recording permission before capture works. The Mac build is Developer ID signed and notarized, so macOS does not block first launch. Webcam bubbles are unavailable when recording a single window.

Recordings capture system audio by default, support optional microphone input and click highlights, and scale down to 4K, 1440p, 1080p, or 720p (1080p or 720p suit chat apps). Scripts and launchers can trigger actions through `photon://capture`, `photon://record`, and `photon://stop` links. Unlike CleanShot X, Photon is open source under GPL-3.0.

The app checks GitHub once a day for updates unless you disable that check in Settings, and it verifies checksums plus signing before installing. The developer says Photon has no analytics or crash reporting, and saved files go only where you choose.
