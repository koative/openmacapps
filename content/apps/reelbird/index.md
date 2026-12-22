---
name: "Reelbird"
summary: "Records screen demos that zoom in on your clicks and typing, with a cursor you can smooth or hide afterwards."
category: "Media"
tags:
  - screen-recording
  - video-editing
  - screencast
  - captions
  - menu-bar
alternativeTo:
  - screen-studio
  - screenflow
repository: "https://github.com/btahir/reelbird"
website: "https://reelbird.app/"
license: "MIT"
licenseUrl: "https://github.com/btahir/reelbird/blob/main/LICENSE"
download: "https://github.com/btahir/reelbird/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-22"
verified: "2026-12-22"
sources:
  - "https://github.com/btahir/reelbird"
  - "https://github.com/btahir/reelbird/blob/main/LICENSE"
  - "https://github.com/btahir/reelbird/releases/tag/v0.4.2"
  - "https://reelbird.app/"
  - "https://github.com/koative/openmacapps/issues/145"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Reelbird's editor with the zoom panel open and zoom segments on the timeline under a recorded app window."
    source: https://github.com/btahir/reelbird/blob/ed77b3d300b8c6f7e7096fb37d82fc94c23c10c9/brand/screenshots/editor-zoom-dark.webp
    credit: Reelbird contributors
assets:
  - path: ./assets/screenshot.webp
    source: https://github.com/btahir/reelbird/blob/ed77b3d300b8c6f7e7096fb37d82fc94c23c10c9/brand/screenshots/editor-zoom-dark.webp
    credit: Reelbird contributors
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/btahir/reelbird/releases/download/v0.4.2/Reelbird-0.4.2.zip
    credit: Reelbird contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Reelbird records a display, a window or an area from the menu bar, with your camera, microphone and system audio on separate tracks. When you stop, the editor has already zoomed in where you clicked and typed, and each zoom sits on the timeline so you can change its depth and timing or delete it. The cursor is drawn again from a log of its movements, so you can smooth it, make it bigger or hide it after recording.

The editor also trims and splits clips, changes speed, blurs or hides private details, adds annotations and arranges the camera bubble. Captions are made on the Mac with Apple's speech recognition. Exports are MP4 in H.264 or HEVC, ProRes MOV or GIF, and a guide export turns a recording into written steps. It covers the auto-zoom work people buy Screen Studio for.

Recording, editing, captions and export are free and need no account. A share link can upload to your own S3-compatible bucket, such as R2, S3 or B2, with the key kept in the Keychain. Hosted links with view counts need Reelbird Pro at $10 a month. A link shared right after recording shows the raw take until you update it, so check blurs before you send it.

Version 0.4.2 is an Apple silicon build for macOS 15 or later, signed with a Developer ID and notarized. It needs Screen Recording, and Accessibility and Input Monitoring only for the optional keystroke overlay. The app sends no analytics and has no updater, so you replace it by hand for new versions. A command-line tool and an MCP server come inside the app.
