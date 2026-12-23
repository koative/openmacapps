---
name: "mVIEW"
summary: "Opens each image in its own window, with thumbnails, per-window zoom and side-by-side comparison."
category: "Media"
tags: ["image-viewer", "photos", "raw", "pdf", "gif"]
alternativeTo:
  - irfanview
repository: "https://github.com/starbudweiser/mVIEW"
website: "https://starbudweiser.github.io/wshowcase/#mVIEW"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mVIEW/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mVIEW/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mVIEW", "https://github.com/starbudweiser/mVIEW/blob/main/LICENSE", "https://github.com/starbudweiser/mVIEW/releases/tag/v1.3.1", "https://github.com/starbudweiser/mVIEW/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mVIEW window in dark mode showing a cartoon rabbit holding an apple in a meadow, with the toolbar on top and a thumbnail bar of eight images along the bottom.", "source": "https://github.com/starbudweiser/mVIEW/blob/openmacapps/docs/screenshot.png", "credit": "mVIEW authors; frame from Big Buck Bunny (c) Blender Foundation"}]
assets:
  - path: ./assets/icon.png
    source: https://github.com/starbudweiser/mVIEW/releases/download/v1.3.1/mVIEW-1.3.1.zip
    credit: mVIEW authors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.png
    source: https://github.com/starbudweiser/mVIEW/blob/openmacapps/docs/screenshot.png
    credit: "mVIEW authors; frame from Big Buck Bunny (c) Blender Foundation"
    license: "App UI: MIT; Big Buck Bunny artwork: CC-BY-3.0, (c) 2008 Blender Foundation, www.bigbuckbunny.org"
icon: ./assets/icon.png
---

mVIEW opens an image in its own window, so you can keep several pictures on screen and compare them. Open one file and the arrow keys or the thumbnail bar move through the rest of its folder.

Each window keeps its own zoom, position and rotation. You can duplicate a window, place windows side by side or tile them, and link zoom and position across windows to compare the same detail in two files. IrfanView, a Windows viewer, also edits and converts pictures, while mVIEW concentrates on looking at them.

- Formats: JPEG, PNG, HEIC, animated GIF, WebP and APNG, TIFF, BMP, ICO, ICNS, JPEG 2000, RAW, multi-page PDF and Sketch previews. AVIF and JPEG XL depend on what macOS supports.
- A file information panel, printing, and drag and drop.
- A setting chooses which file extensions open with mVIEW when you double-click them.
- Updates: a daily check of GitHub releases verifies the Developer ID signature, and your open images reopen after the restart. A setting turns automatic installation off, and a button checks on demand.

The interface comes in English, French, Spanish and Italian and follows the Mac's preferred language. The release runs on macOS 13 or later, on Apple silicon and Intel, and is notarized.
