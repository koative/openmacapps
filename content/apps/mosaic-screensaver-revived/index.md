---
name: "Mosaic"
summary: "Brings back the Leopard Mosaic screensaver, zooming out through photo mosaics built from your own pictures."
category: "Media"
tags:
  - screensaver
  - photos
  - photo-library
  - desktop
repository: "https://github.com/vastunghia/mosaic-screensaver-revived"
website: "https://vastunghia.github.io/mosaic-screensaver-revived/"
license: "MIT"
licenseUrl: "https://github.com/vastunghia/mosaic-screensaver-revived/blob/main/LICENSE"
download: "https://github.com/vastunghia/mosaic-screensaver-revived/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/vastunghia/mosaic-screensaver-revived"
  - "https://github.com/vastunghia/mosaic-screensaver-revived/blob/main/LICENSE"
  - "https://github.com/vastunghia/mosaic-screensaver-revived/releases/tag/v1.0.1"
  - "https://vastunghia.github.io/mosaic-screensaver-revived/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/vastunghia/mosaic-screensaver-revived/blob/main/docs/media/icon.png
    credit: vastunghia
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mosaic is a screensaver that zooms out without end: each photograph turns out to be one tile in a mosaic that forms another photograph, which is itself a tile in the next one. Apple shipped the effect in Mac OS X 10.5 and dropped it in 10.8. This version is a clean-room rebuild drawn with Metal, and it uses your own pictures.

A screensaver cannot read the Photos library itself, so the download is an app called Mosaic Companion. It installs the screensaver, prepares reduced copies of your photographs and keeps the settings, running at login without a window to follow library changes.

- Pick the whole library, chosen albums and folders, or a folder of images outside Photos.
- Up to 8,192 photographs are chosen across the years, the most recent or at random, and refreshed weekly by default.
- Screenshots, receipts, document photos and the lowest-rated tenth of each month are left out unless you turn that off.
- Portraits are cropped around faces found on your Mac, and close-ups switch to sharper copies.

It works with Optimize Mac Storage. Downloading sharper copies from iCloud is optional and capped per day and week. The copies take about 1.2 GB for 2,048 photographs. Any picture not hidden in Photos may fill the screen while you are away, so choose albums if that matters.

The app, screensaver and help come in English, French, German, Italian and Spanish. It needs macOS 15 or later and at least 100 photographs, and shows on the main display only. The Universal disk image is not notarized, so the first launch needs approval in Privacy and Security settings.
