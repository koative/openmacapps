---
name: "CropBatch"
summary: "Applies one set of crop, resize, blur and watermark settings to a whole batch of images in a single pass."
category: "Media"
tags:
  - image-editor
  - batch-processing
  - images
  - screenshots
repository: "https://github.com/Xpycode/CropBatch"
website: "https://apps.lucesumbrarum.com/apps/cropbatch.html"
license: "MIT"
licenseUrl: "https://github.com/Xpycode/CropBatch/blob/main/LICENSE"
download: "https://github.com/Xpycode/CropBatch/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Xpycode/CropBatch"
  - "https://github.com/Xpycode/CropBatch/blob/main/LICENSE"
  - "https://github.com/Xpycode/CropBatch/releases"
  - "https://apps.lucesumbrarum.com/apps/cropbatch.html"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Xpycode/CropBatch/releases/download/v1.6/CropBatch-1.6.dmg"
    credit: "Luces Umbrarum"
    license: "MIT; upstream app icon, trademarks retained"
---

Drag a folder of screenshots or photos into CropBatch to trim, blur sensitive details, watermark, and resize every file in one pass. You can adjust crop edges with handles or exact pixel values, apply global blur or pixelate regions with per-image overrides, round corners, and split images into tiled grids.

CropBatch requires macOS 15.0 or later. Note that the repository README previews a 1.7 interface in final testing, while the public GitHub download is still 1.6. Using Save in Place overwrites your original files after confirmation, so use standard export when you need to keep originals or convert formats.

Export supports PNG, JPEG, HEIC, TIFF, and WebP, including lossy or lossless WebP, while PNG and WebP preserve transparency for rounded corners. You can resize to fixed dimensions, cap width or height, scale by percentage, preview estimated output sizes, and automate processing with a watched folder. Keyboard shortcuts handle navigation, edge snapping, blur drawing, undo, and fine 1-pixel or 10-pixel crop tweaks.

The 1.6 release is notarized and stapled, and building from source requires Xcode 16 or later. Image processing stays local on your Mac with no uploads, though update checks contact the update service.
