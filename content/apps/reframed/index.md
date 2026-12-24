---
name: "Reframed"
summary: "Records your screen, a window, or an iOS device, then adds cursor zooms, captions, and a webcam overlay before exporting."
category: "Media"
tags:
  - screen-recording
  - video-editor
  - video
  - screen-recorder
alternativeTo:
  - screenflow
  - camtasia
  - screen-studio
repository: https://github.com/jkuri/Reframed
website: https://www.reframed.dev/
license: "MIT"
licenseUrl: https://github.com/jkuri/Reframed/blob/main/LICENSE
download: https://github.com/jkuri/Reframed/releases/latest
macos: "15"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/jkuri/Reframed
  - https://github.com/jkuri/Reframed/blob/main/LICENSE
  - https://github.com/jkuri/Reframed/releases/latest
  - https://www.reframed.dev/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/jkuri/Reframed/main/Reframed/Assets.xcassets/AppIcon.appiconset/AppIcon.png
    credit: "Jan Kuri"
    license: "MIT repository asset; name and icon retained by Jan Kuri"
---

Start a demo or tutorial recording from your entire screen, a single window, a custom region, or a USB-connected iOS device, then move straight into the built-in timeline editor. Reframed saves source recordings and edits inside `.frm` project bundles and captures cursor position and clicks at 120 Hz. It is an open-source MIT alternative to Screen Studio.

- Timeline editing: Trim video, system audio, and microphone tracks separately, cut segments, adjust per-track volume, and reduce mic noise with RNNoise.
- Cursor and zoom effects: Generate auto-zoom keyframes from click clusters, add manual keyframes, lock the viewport to the pointer, or apply custom cursors, click sounds, and a spotlight.
- Webcam overlays: Place your camera as picture-in-picture or fullscreen segments, with background replacement through person segmentation.
- On-device captions: Transcribe microphone or system audio locally with WhisperKit, style the text, and burn captions in or export SRT and VTT files.
- Export options: Render MP4 or MOV with H.264, H.265, ProRes 422, or ProRes 4444, or GIF via gifski, with presets for YouTube, X, TikTok, Instagram, and Discord.

Reframed requires macOS 15.0 or later, plus Screen Recording and Accessibility permissions. Microphone and Camera permissions are optional. On-device captions rely on WhisperKit for Apple silicon and download a speech model on first use.
