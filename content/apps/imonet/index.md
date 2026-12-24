---
name: "iMonet"
summary: "Image viewer for macOS with animated GIF, APNG and WebP playback, and zoom that follows the mouse cursor."
category: "Media"
tags:
  - images
  - native
  - mouse
alternativeTo:
  - irfanview
repository: "https://github.com/wflixu/iMonet"
website: "https://github.com/wflixu/iMonet"
license: "GPL-3.0"
licenseUrl: "https://github.com/wflixu/iMonet/blob/main/LICENSE"
download: "https://github.com/wflixu/iMonet/releases/latest"
macos: "15.6"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/wflixu/iMonet"
  - "https://github.com/wflixu/iMonet/blob/main/LICENSE"
  - "https://github.com/wflixu/iMonet/releases/latest"
  - "https://apps.apple.com/cn/app/imonet/id6770070921?mt=12"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/wflixu/iMonet/main/Sources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "wflixu"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Open any image in a folder and press the arrow keys to step through the rest, with zoom centered right under your mouse pointer. The app indexes the surrounding folder automatically and stores a security-scoped bookmark, so you grant folder access once. Unlike IrfanView, iMonet is open source under GPL-3.0.

- Plays animated GIF, APNG, and WebP files frame by frame with looping, and lets you zoom or pan while the animation runs.
- Zooms with Cmd-scroll centered on the cursor, a trackpad pinch, or toolbar buttons, plus one-click resets to actual size or fit to window.
- Rotates static images losslessly in 90-degree steps, while rotating animated formats changes the display only.
- Copies image data or file paths from the context menu, prints through the macOS print panel, and moves files to the Trash after confirmation.
- Shows a thumbnail strip on the left that auto-hides for single images, plus a right-hand info panel with pixel dimensions, file size, format, and modification date.

Click the image area to hide or show the controls, which tuck away again after five seconds. The app uses only Apple frameworks, including SwiftUI, AppKit, ImageIO, and StoreKit, with no external dependencies.

The app requires macOS 15.6 or later on Apple silicon, though the README lists macOS 15.0. Building from source needs Swift 6.2 or later. Optional yearly and lifetime support purchases use StoreKit through the App Store. Releases are signed with a Developer ID and notarized.
