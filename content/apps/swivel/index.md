---
name: "Swivel"
summary: "Offline converter for images and other files, run from a radial menu that opens while you drag a file."
category: "Utilities"
tags:
  - images
  - offline
  - automation
repository: "https://github.com/jonathanlotan/Swivel"
website: "https://jonathanlotan.github.io/Swivel/"
license: "MIT"
licenseUrl: "https://github.com/jonathanlotan/Swivel/blob/main/LICENSE"
download: "https://github.com/jonathanlotan/Swivel/releases/latest"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/jonathanlotan/Swivel"
  - "https://github.com/jonathanlotan/Swivel/blob/main/LICENSE"
  - "https://github.com/jonathanlotan/Swivel/releases"
  - "https://jonathanlotan.github.io/Swivel/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jonathanlotan/Swivel/releases/download/v1.0.0/Swivel.dmg
    credit: Swivel contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Start dragging files in Finder or on the desktop, tap Shift, Command, or Control, and drop them onto the radial menu. The Convert ring handles images, video, audio, documents, and archives. The Tools ring resizes, crops, rotates, compresses, removes metadata, recognizes text, and merges or splits PDFs. The Actions ring shares files, shows metadata, copies paths, or opens Terminal. Scroll or tap another key to switch rings. You can also use the menu bar icon, Quick Action, Shortcuts, or the `swivel` CLI.

Swivel only writes formats that macOS encodes natively, so it cannot export WebP, JPEG XL, MP3, Ogg, WebM, or MKV. It can read WebP, EXR, and SVG. Background removal requires macOS 14 or later. The app runs on Apple silicon with macOS 13 Ventura or later and is tested on macOS 26.

Results appear next to the original without overwriting existing files. Compress and Fit to Size save nothing if the output is not smaller, and archive extraction stays inside its folder. The menu works without Accessibility or Input Monitoring permissions, and the DMG is signed and notarized.

Nothing leaves your Mac: there is no network code, no account, and no telemetry, and automated tests block networking APIs from linking. Metadata shows coordinates without a map. Swivel never checks for updates, so update via Homebrew or GitHub releases. It is MIT licensed.
