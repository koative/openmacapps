---
name: "MosaicoCam"
summary: "Applies looks, background blur, face lighting and zoom to a webcam and passes the result to video call apps as a virtual camera."
category: "Media"
tags:
  - camera
  - webcam
  - virtual-camera
  - video-calls
  - noise-suppression
alternativeTo:
  - snap-camera
repository: "https://github.com/gkostadinov/mosaico-cam"
website: "https://github.com/gkostadinov/mosaico-cam"
license: "MIT"
licenseUrl: "https://github.com/gkostadinov/mosaico-cam/blob/main/LICENSE"
download: "https://github.com/gkostadinov/mosaico-cam/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/gkostadinov/mosaico-cam"
  - "https://github.com/gkostadinov/mosaico-cam/blob/main/LICENSE"
  - "https://github.com/gkostadinov/mosaico-cam/blob/main/THIRD_PARTY_NOTICES.md"
  - "https://github.com/gkostadinov/mosaico-cam/releases/tag/v0.2.2"
  - "https://help.snapchat.com/hc/en-us/articles/7012304217876-Snap-Camera"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gkostadinov/mosaico-cam/releases/download/v0.2.2/MosaicoCam-0.2.2.zip
    credit: MosaicoCam contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MosaicoCam sits between your webcam and a video call. You adjust the picture in its window, then choose MosaicoCam as the camera in FaceTime, Zoom, Teams, Photo Booth or a browser. It was written for the ESP-Mosaico, a small USB camera board, and accepts any other camera the Mac can see.

- Look presets sit beside sliders for exposure, contrast, saturation, warmth, vignette and glow.
- Backgrounds can be blurred, dimmed, or replaced with a colour or your own image.
- Follow Face pans and zooms to keep you in frame, and other switches light your face or soften skin.
- Upscaling raises a 720p camera to as much as 4K with MetalFX or Apple's own model.
- A second virtual device, MosaicoCam Microphone, removes background noise from your voice.

Snap Camera, which Snap has withdrawn, put animated face Lenses on a webcam. MosaicoCam has no masks or face effects of that kind; it changes the look of the picture and what is behind you.

Setup takes a few steps. macOS blocks the camera extension until you switch it on under Login Items & Extensions in System Settings, and the microphone driver asks for an administrator password. Apps that were open need a restart before they see the new camera.

Version 0.2.2 needs an Apple silicon Mac with macOS 26 or later, and the download is signed and notarized. The developer calls it an early project, tested on a single M3 Max. The sharper neural upscaling models are not in the download because their training data was licensed for research only.
