---
name: "Lighter"
summary: "Shrinks and converts photos, videos, audio, PDFs and office files on your Mac, from a window or a right-click in Finder."
category: "Utilities"
tags:
  - compression
  - conversion
  - image-converter
  - video-converter
  - pdf
  - finder
  - cross-platform
alternativeTo:
  - permute
repository: https://github.com/416rehman/Lighter
website: https://github.com/416rehman/Lighter
license: "MIT OR Apache-2.0"
licenseUrl: https://github.com/416rehman/Lighter/blob/main/LICENSE-MIT
download: https://github.com/416rehman/Lighter/releases/latest
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: 416rehman/tap/lighter
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/416rehman/Lighter
  - https://github.com/416rehman/Lighter/blob/main/LICENSE-MIT
  - https://github.com/416rehman/Lighter/releases/tag/v1.1.0
  - https://github.com/416rehman/Lighter/blob/main/LICENSE-APACHE
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/416rehman/Lighter/releases/download/v1.1.0/Lighter-1.1.0-universal.dmg
    credit: Lighter contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lighter makes files smaller without uploading them anywhere. Drop photos, clips or documents into the window, choose Lossless, Balanced or Aggressive, and it saves reduced copies next to the originals.

You can also give it a target, such as a file size or a percentage. If the result would be larger than the source, it does not replace it.

- Finder's Services menu has a Make Lighter command for files and folders.
- Photos convert between HEIC, PNG, JPEG, WebP, AVIF and JPEG XL. Videos become MP4, WebM, MOV, MKV, GIF or plain audio.
- Clips can be trimmed, muted, resized and cropped.
- PDF pages can be split off, combined or saved as images, and images can be gathered into a PDF.
- Text can be converted between PDF, DOCX, ODT and TXT.

Originals stay unless you ask to replace them, and replaced files go to the Trash with an undo. Permute is a Mac-only converter for media. Lighter also handles office documents, and runs on Windows and Linux.

For people who prefer the terminal there is a lighter command, and one of its options serves the app as a local web page.

The disk image is large for this kind of tool, at about 230 MB. Version 1.1.0 is a universal build for macOS 12 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
