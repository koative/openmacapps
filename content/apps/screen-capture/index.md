---
name: "Screen Capture"
summary: "Captures screen regions with inline annotation and stitches scrolling long captures using ScreenCaptureKit."
category: "Utilities"
tags:
  - screenshots
  - screenshot-tool
  - native
alternativeTo:
  - cleanshot
repository: "https://github.com/nasadunadu/screen-capture-macos"
website: "https://nasadunadu.github.io/screen-capture-macos/"
license: "Apache-2.0"
licenseUrl: "https://github.com/nasadunadu/screen-capture-macos/blob/main/LICENSE"
download: "https://github.com/nasadunadu/screen-capture-macos/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nasadunadu/screen-capture-macos"
  - "https://github.com/nasadunadu/screen-capture-macos/blob/main/LICENSE"
  - "https://github.com/nasadunadu/screen-capture-macos/releases/latest"
  - "https://nasadunadu.github.io/screen-capture-macos/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/nasadunadu/screen-capture-macos/releases/latest/download/ScreenCapture-0.5.0-macos-arm64.dmg"
    credit: "nasadunadu"
    license: "Apache-2.0; upstream app icon from AppIcon.icns in ScreenCapture.app, trademarks retained"
---

Press Command-4 to select a screen region with an inline annotation toolbar, or press Command-5 to stitch a tall page into a scrolling long capture. Both shortcuts are customizable in Settings, and Escape cancels an active capture or export.

Region captures give you four-corner rulers, vector markup tools, and full-resolution redaction in pixelate, blur, solid black, or solid white using rectangle or brush modes. Scrolling long captures run at 60 fps, trim repeated sticky headers and footers, and display a rolling Retina side preview. A direct save button on the long-capture bar writes PNG or JPEG files, and cancelling the save panel keeps your stitched image cached so you can retry.

The current build requires macOS 14.0 or later on Apple silicon. If you use an Intel Mac, the project points you to the older universal v0.4.14 release. Screen Recording permission is requested on your first capture, and the app never records audio or video. It ships Developer ID signed and Apple notarized, so it launches without Gatekeeper workarounds.

Unlike CleanShot X, Screen Capture is open source under the Apache 2.0 license. The developer says it has no accounts, no analytics, no cloud uploads, and no network access, keeping every captured pixel on your Mac.
