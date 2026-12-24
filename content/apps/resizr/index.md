---
name: "Resizr"
summary: "Generates iOS app icon sets and image assets from one source image; the Android output was never finished."
category: "Design"
tags:
  - image-editor
  - images
  - developer-utilities
maintenance: unmaintained
maintenanceNote: "No commits or release since December 2019, as of 2026-11-06."
repository: "https://github.com/onurgenes/Resizr"
website: "https://github.com/onurgenes/Resizr"
license: "MIT"
licenseUrl: "https://github.com/onurgenes/Resizr/blob/master/LICENSE"
download: "https://github.com/onurgenes/Resizr/releases/latest"
macos: "10.13"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/onurgenes/Resizr"
  - "https://github.com/onurgenes/Resizr/blob/master/LICENSE"
  - "https://github.com/onurgenes/Resizr/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/onurgenes/Resizr/master/Resizr/Assets.xcassets/AppIcon.appiconset/Resizr-Icon-512@2x.png"
    credit: "Onur Genes (Resizr)"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop in one image, and Resizr writes the icon set and the image sizes an iOS app needs into a folder you choose. It saves developers and designers from cutting each size by hand.

Start from a large picture. The README suggests a PNG of 1536 by 1536 pixels, and the planned warning for images that are too small was never finished. Check the dimensions yourself, because a small source gives you blurry icons. Icon sets for Android are also still on the to-do list, so the tool covers only the iOS side.

The project is unmaintained and has had no commits or releases since December 2019. Apple has changed the icon requirements of its platforms since then, so compare the output with what your version of Xcode asks for.

Version 1.3.2 is signed with a Developer ID and notarized by Apple. It needs macOS 10.13 or later and is built for Intel only, which means Rosetta 2 on Apple silicon.
