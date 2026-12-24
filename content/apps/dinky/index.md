---
name: "Dinky"
summary: "Shrinks images, videos and PDFs by drag and drop, with presets, watch folders and format conversion."
category: "Utilities"
tags:
  - compression
  - images
  - video
  - files
repository: "https://github.com/heyderekj/dinky"
website: "https://dinkyfiles.com"
license: "MIT"
licenseUrl: "https://github.com/heyderekj/dinky/blob/main/LICENSE"
download: "https://github.com/heyderekj/dinky/releases"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/heyderekj/dinky"
  - "https://github.com/heyderekj/dinky/blob/main/LICENSE"
  - "https://github.com/heyderekj/dinky/releases"
  - "https://dinkyfiles.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/heyderekj/dinky/releases/download/v2.17.0/Dinky-2.17.0.dmg"
    credit: "Testament Made, LLC"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop images, videos, PDFs, or folders onto the window, Dock icon, or optional corner dropzone to save smaller copies next to the originals. You can also paste an image with Command-Shift-V, pass a direct file link up to 500 MB, or pull images from a web page address. Dinky exports images as WebP, AVIF, lossless PNG, HEIC, or JPEG, with max width, scaling, and target file size options.

Videos export to MP4 using H.264 or HEVC, with quality presets and an optional file size limit that lowers quality and resolution to fit. PDFs flatten by default or rewrite via qpdf to keep text and links, with optional on-device Vision OCR for scanned pages.

Named presets bundle formats, output folders, and watch folders that compress new files automatically. A menu bar panel, before-and-after slider, Finder Quick Action, Shortcuts action, and optional CLI or loopback API (`dinky serve` with a token) handle batch and scripted workflows.

Current 2.x builds require Apple silicon and macOS 15 or later. Intel Macs cannot run 2.x. Older image-only 1.x releases stay on GitHub. The app is not notarized. macOS may block the first launch until you allow it in System Settings under Privacy & Security, or remove the quarantine attribute. Compression runs locally; network downloads happen when you supply a URL, load images from a web page, or install an update.
