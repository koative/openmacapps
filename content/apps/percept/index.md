---
name: "Percept"
summary: "Runs Core ML and Vision models on live camera or screen input for detection, emotion, privacy, and focus."
category: "Utilities"
tags:
  - machine-learning
  - computer-vision
  - camera
  - menu-bar
repository: "https://github.com/christofilojohn/MacPercept"
website: "https://perceptapp.pages.dev/"
license: "Apache-2.0"
licenseUrl: "https://github.com/christofilojohn/MacPercept/blob/main/LICENSE"
download: "https://github.com/christofilojohn/MacPercept/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/christofilojohn/MacPercept"
  - "https://github.com/christofilojohn/MacPercept/blob/main/LICENSE"
  - "https://github.com/christofilojohn/MacPercept/releases/latest"
  - "https://perceptapp.pages.dev/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/christofilojohn/MacPercept/releases/download/1.0/MacVisionTools-1.0.0.zip"
    credit: "christofilojohn (Mac Vision Tools)"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Open the menu bar panel, pick a camera or screen source and start real-time computer vision on your Mac. Four modes cover object detection with labeled boxes using SSD MobileNet V2, emotion classification with recent history using Emotieff and Apple Vision, Privacy Guard, and Focus Timer head-pose tracking.

You can show results in a window or overlay at 10, 30, 60, or Max FPS and adjust the confidence threshold. Alongside the bundled models, you can load custom .mlmodel, .mlpackage, or .mlmodelc files. Privacy Guard starts the screen saver once a person threshold is reached, but locking requires the macOS setting that asks for a password immediately.

The app was called Mac Vision Tools until late 2026. It runs on macOS 13, though macOS 14 or later is recommended. Grant Camera permission for camera, emotion, and focus modes, and Screen Recording permission for screen capture. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings.

Inference runs locally through Core ML and Vision. According to the developer, frames are not saved, and there are no accounts, analytics or uploads.
