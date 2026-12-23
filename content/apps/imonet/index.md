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
verified: "2026-11-06"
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

iMonet opens a folder of images and lets you step through them with the arrow keys or a thumbnail strip. Animated GIF, APNG and WebP files play frame by frame, and zoom centres on the cursor, with Cmd-scroll or a trackpad pinch. You can rotate, print, copy or move an image to the Trash, and an info panel shows its pixel size, file size, format and date. IrfanView does this kind of folder browsing on Windows, with editing tools and plug-ins that iMonet does not have. It is written in SwiftUI and uses only Apple frameworks.

It needs macOS 15.6 or later on Apple silicon; the app's own minimum version is 15.6 even though the README says 15.0. The release app is notarized. The App Store listing also offers optional yearly and lifetime support purchases, while the GitHub download is free.
