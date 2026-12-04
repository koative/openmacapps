---
name: "Capso"
summary: "Takes screenshots and screen recordings from one capture toolbar, with annotation, scrolling capture, OCR and GIF export."
category: "Productivity"
tags:
  - screenshot-tool
  - screen-recorder
  - annotation
  - ocr
  - gif
alternativeTo: ["cleanshot"]
repository: "https://github.com/lzhgus/Capso"
website: "https://github.com/lzhgus/Capso"
license: "MIT"
licenseUrl: "https://github.com/lzhgus/Capso/blob/main/LICENSE"
download: "https://github.com/lzhgus/Capso/releases/latest"
macos: "15"
arch: both
notarized: true
homebrew: "capso"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/lzhgus/Capso"
  - "https://github.com/lzhgus/Capso/blob/main/LICENSE"
  - "https://github.com/lzhgus/Capso/releases/tag/v1.2.11"
assets:
  - path: ./assets/icon.png
    source: https://github.com/lzhgus/Capso/releases/download/v1.2.11/Capso-1.2.11.dmg
    credit: Capso contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Capso opens a floating capture toolbar where you pick area, full screen, window, scrolling, timer, text recognition or recording. After a capture, a small preview card lets you copy the image, save it, pin it above other windows or drag it straight into another app.

The editor covers the usual markup:

- arrows, rectangles, ellipses, text, freehand lines, a highlighter and numbered counters;
- pixelate and blur for hiding names or keys before you share;
- a background, padding, rounded corners and a shadow for presentable screenshots;
- in-place annotation of an area capture before the original is saved.

Recording saves MP4 or GIF with system audio, the microphone and a webcam bubble in four shapes. A recording editor trims the clip, suggests zooms, smooths the cursor and adds a background. Scrolling capture stitches long pages into one image. OCR copies the text in a selected area, and Capture and Translate shows that text translated in a floating card. A history window keeps past screenshots, GIFs and recordings.

Uploading is optional and goes to a Cloudflare R2 bucket you set up yourself, with no hosted service behind it.

CleanShot X covers the same ground with a paid licence and its own cloud. Capso is MIT-licensed and keeps sharing on storage you control. Version 1.2.11 needs macOS 15 or later, ships as a Universal build for Apple silicon and Intel, and is notarized. It asks for Screen Recording, camera and microphone access the first time you use each.
