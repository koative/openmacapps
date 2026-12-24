---
name: "BetterShot"
summary: "Takes screenshots, records the screen and edits both in one app, with OCR, a color picker and a media gallery."
category: "Media"
tags:
  - screenshots
  - screen-recording
  - annotation
  - ocr
  - video-editor
  - screenshot-tool
  - screen-recorder
alternativeTo:
  - cleanshot
  - snagit
repository: "https://github.com/KartikLabhshetwar/better-shot"
website: "https://www.bettershot.site"
license: "BSD-3-Clause AND AGPL-3.0-only"
licenseUrl: "https://github.com/KartikLabhshetwar/better-shot/blob/main/LICENSE"
download: "https://github.com/KartikLabhshetwar/better-shot/releases/latest"
macos: "14"
arch: both
freeDownload: true
homebrew: "bettershot"
featured: false
added: '2026-10-17'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - "https://github.com/KartikLabhshetwar/better-shot"
  - "https://github.com/KartikLabhshetwar/better-shot/blob/main/LICENSE"
  - "https://github.com/KartikLabhshetwar/better-shot/releases/latest"
  - "https://github.com/KartikLabhshetwar/better-shot/blob/main/Resources/Licenses/Cap.txt"
  - "https://formulae.brew.sh/cask/bettershot"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "BetterShot editing a screenshot with an arrow, a box and numbered markers, with layout and camera controls on the left."
    source: "https://github.com/KartikLabhshetwar/better-shot/blob/0e005e9ce4bcf0c35f6672367e659039bbb85f90/bettershot-landing/public/features/screenshot-editor-dark.webp"
    credit: "BetterShot contributors"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/KartikLabhshetwar/better-shot/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512.png"
    credit: "Kartik Labhshetwar"
    license: "BSD-3-Clause repository asset; app name and icon retained by Kartik Labhshetwar"
  - path: ./assets/screenshot.webp
    source: "https://github.com/KartikLabhshetwar/better-shot/blob/0e005e9ce4bcf0c35f6672367e659039bbb85f90/bettershot-landing/public/features/screenshot-editor-dark.webp"
    credit: "BetterShot contributors"
    license: "BSD-3-Clause AND AGPL-3.0-only (repository license); upstream README screenshot, trademarks retained"
---

Press ⌘⇧4 in BetterShot and select an area, and the capture lands in a floating preview where you copy, save, pin or edit it. The same app records the screen and edits the video afterward, so one tool covers a bug report and a product demo.

- Capture a region, window, full screen or scrolling page.
- Mark up images with arrows, text, numbered markers and blur, then frame them with a background and shadow.
- Record a display, window or area with system audio, microphone and camera.
- Cut the recording, change its speed and add zooms, captions, masks and 3D shots.
- Pull text or a color from the screen.

Edits never touch the original capture. Finished video exports as MP4 or MOV at 30 or 60 frames per second.

CleanShot X shares captures through its own cloud. BetterShot uploads to a Cloudflare R2 bucket that you own and set up, and anyone with the link can view the file. Outside of sharing, the project says it goes online only to check GitHub for updates.

You need macOS 14 or later, with separate downloads for Apple silicon and Intel. Microphone narration requires macOS 15, while narration subtitles need macOS 26. Setup asks for Screen Recording and Accessibility access.

Most of the code is under a BSD license. The 3D effects are adapted from Cap and carry the stricter AGPL-3.0, which matters if you plan to redistribute the app.
