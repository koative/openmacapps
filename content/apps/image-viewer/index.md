---
name: "Image Viewer"
summary: "Small image viewer that steps through a folder with the keyboard and never changes the files it opens."
category: "Media"
tags:
  - images
  - keyboard
  - files
  - native
alternativeTo:
  - irfanview
repository: "https://github.com/ed0157/ImageViewer"
website: "https://github.com/ed0157/ImageViewer"
license: "MIT"
licenseUrl: "https://github.com/ed0157/ImageViewer/blob/main/LICENSE"
download: "https://github.com/ed0157/ImageViewer/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ed0157/ImageViewer"
  - "https://github.com/ed0157/ImageViewer/blob/main/LICENSE"
  - "https://github.com/ed0157/ImageViewer/blob/main/NOTICE.md"
  - "https://github.com/ed0157/ImageViewer/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ed0157/ImageViewer/main/Resources/AppIcon.icns"
    credit: "ed0157"
    license: "All rights reserved; icon not covered by the MIT code license (see UPSTREAM-NOTICE.txt)"
---

Image Viewer is a small macOS viewer modeled on Preview. Open one image and step through the other images in its folder with the arrow keys or Space. It zooms, rotates for display only (the file on disk is not changed), sets a desktop picture, shows image information and uses the standard share menu. IrfanView, a Windows program, can crop and convert the files it shows; Image Viewer has no editing at all. It suits people who sort through folders of photos or scans and want a light viewer that never edits the originals.

Requires macOS 14 or later and runs on Apple silicon and Intel. The app is not notarized, so macOS blocks the first launch; allow it under System Settings, Privacy & Security, with Open Anyway, as the README describes. The app has no network code and is not sandboxed. The MIT license covers the source code only: the app icon is all rights reserved and is shown here only to identify the app.
