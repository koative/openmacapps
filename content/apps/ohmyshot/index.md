---
name: "OhMyShot"
summary: "Takes screenshots and screen recordings, marks them up, pins them on screen and copies the text inside them."
category: "Utilities"
tags:
  - screenshot-tool
  - screenshots
  - screen-recording
  - annotation
  - ocr
  - menu-bar
alternativeTo:
  - cleanshot
  - snipaste
  - gyazo
repository: "https://github.com/MMFoundation/OhMyShot"
website: "https://www.ohmyshot.org/"
license: "GPL-3.0"
licenseUrl: "https://github.com/MMFoundation/OhMyShot/blob/main/LICENSE"
download: "https://github.com/MMFoundation/OhMyShot/releases/latest"
homebrew: "ohmyshot"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/MMFoundation/OhMyShot"
  - "https://github.com/MMFoundation/OhMyShot/blob/main/LICENSE"
  - "https://github.com/MMFoundation/OhMyShot/releases/tag/v0.6.2"
  - "https://www.ohmyshot.org/"
  - "https://cleanshot.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/MMFoundation/OhMyShot/releases/download/v0.6.2/OhMyShot-0.6.2.dmg
    credit: MMFoundation
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OhMyShot captures the screen from the menu bar. Click its icon or press a shortcut, then take an area, a window, a whole display or a timed shot. Each capture lands on a small card in a screen corner, where you copy it, save it, mark it up, pin it above other windows or drag it into another app.

- The editor adds arrows, shapes, text, counters, a magnifier, and blur or pixelation, and it suggests areas to redact from the text it recognises.
- Capture Text copies the words in any area of the screen, and the capture history is searchable by the text inside each image, Chinese included.
- Recordings save a screen, window or area as MP4 or GIF with system audio, microphone, camera, clicks and keystrokes. A Studio view trims, crops, speeds up and zooms them.
- Scrolling capture stitches a long page into one picture, in any of four directions.
- A colour picker and a pixel ruler that snaps to interface edges sit in the same launcher.

CleanShot X covers the same mix of screenshots, recordings, markup and text recognition as a paid app. OhMyShot also answers CleanShot's URL scheme, so a script that calls `cleanshot://` keeps working once you change the prefix to `ohmyshot://`. Uploads go only to storage you configure yourself, such as an S3-compatible bucket, WebDAV or your own HTTP endpoint.

Version 0.6.2 needs macOS 26 or later on an Apple silicon Mac, and the download is notarized. The interface is in English, Simplified and Traditional Chinese, Japanese, Spanish and French.
