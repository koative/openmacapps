---
name: "HiPixel"
summary: "Upscales images on your Mac with Upscayl AI models, via drag and drop, batches, watched folders, or Shortcuts."
category: "AI"
tags:
  - image-upscaling
  - images
  - local-ai
  - automation
alternativeTo:
  - topaz-gigapixel
repository: "https://github.com/okooo5km/HiPixel"
website: "https://hipixel.5km.tech"
license: "AGPL-3.0"
licenseUrl: "https://github.com/okooo5km/HiPixel/blob/main/LICENSE"
download: "https://github.com/okooo5km/HiPixel/releases/latest"
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/okooo5km/HiPixel"
  - "https://github.com/okooo5km/HiPixel/blob/main/LICENSE"
  - "https://github.com/okooo5km/HiPixel/releases/latest"
  - "https://hipixel.5km.tech"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/okooo5km/HiPixel/main/HiPixel/Assets.xcassets/AppIcon.appiconset/icon_512x512.png"
    credit: "5KM Software Tech Co., Ltd."
    license: "AGPL-3.0 repository asset; app name and icon retained by 5KM Software Tech Co., Ltd."
---

Drop one or more images into the HiPixel window and it upscales them automatically with Upscayl AI models. It handles single files or batches, and lets you save manually or automatically.

Choose from Standard, Lite, High Fidelity, or Digital Art, or load custom ncnn `.bin` and `.param` model pairs from a local folder; custom models take precedence. You can pick a specific GPU and custom tile size. A comparison viewer provides 1x to 5x zoom, panning, and one-click reprocessing before export to PNG, JPG, WebP, or the original format.

- Double processing runs two upscale passes, and optional Test-Time Augmentation slows work for higher quality.
- Watched folders process new images automatically, and EXIF camera and orientation data stays intact.
- A `hipixel://` URL scheme and the "Upscale Images" Shortcuts action expose settings to scripts.
- Menu bar access includes optional Dock icon hiding, and optional Zipic integration (requiring Zipic installed) compresses finished images.

HiPixel needs macOS 13 or later. On first launch, it downloads `upscayl-bin` and the AI models, checks their SHA-256 hashes, and stores them in `~/Library/Application Support/hipixel/`. It checks for updates at launch via Sparkle. Unlike Topaz Gigapixel, HiPixel is open source under AGPL-3.0.
