---
name: "Achico"
summary: "Compresses PDFs, images, videos, and audio locally through a minimal drag-and-drop window."
category: "Utilities"
tags:
  - compression
  - files
  - pdf
repository: "https://github.com/nuance-dev/achico"
website: "https://github.com/nuance-dev/achico"
license: "MIT"
licenseUrl: "https://github.com/nuance-dev/achico/blob/master/LICENSE"
download: "https://github.com/nuance-dev/achico/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release since November 2024."
icon: "./assets/icon.png"
sources:
  - "https://github.com/nuance-dev/achico"
  - "https://github.com/nuance-dev/achico/blob/master/LICENSE"
  - "https://github.com/nuance-dev/achico/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/nuance-dev/achico/releases/download/v3.2.1/Achico.app.zip"
    credit: "nuance-dev"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop heavy PDFs, images, videos, or audio files into the window for smaller copies before sending them. Achico runs locally on your Mac. It uses PDFKit, AVFoundation, and Core Graphics, processing files in parallel through a SwiftUI interface.

Drag multiple files in at once or choose them from a file dialog, and a progress indicator tracks each file before reporting the space saved afterward. System light or dark appearance works.

- Supported images and documents: Accepts PDF, JPEG, PNG, HEIC, TIFF, still and animated GIF, BMP, WebP, SVG, ICO, and CR2, NEF, or ARW RAW files.
- Supported video and audio: Handles MP4, MOV, AVI, MPEG, M4V, WAV, MP3, and AIFF.
- Compression controls: Adjusts quality levels, sets maximum dimensions for images and videos, and keeps or removes metadata.
- Automatic conversion: Converts less efficient formats automatically as part of shrinking them.

Achico requires macOS 14.0 or later and ships as a zipped app under the MIT license, with its last release arriving in November 2024 to fix replacing existing files. The repository calls it a local compressor. Folder monitoring, custom presets, Quick Look integration, and progress notifications remain planned rather than built in.
