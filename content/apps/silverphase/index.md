---
name: "Silverphase"
summary: "Simulates shooting a photo on film, developing it and printing it on paper, from RAW or rendered images."
category: "Media"
tags:
  - photography
  - raw-editor
  - images
  - film
repository: "https://github.com/akinal5765-byte/Silverphase"
website: "https://akinal5765-byte.github.io/Silverphase/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/akinal5765-byte/Silverphase/blob/main/COPYING"
download: "https://github.com/akinal5765-byte/Silverphase/releases/tag/macos-v1.4.5"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/akinal5765-byte/Silverphase"
  - "https://github.com/akinal5765-byte/Silverphase/blob/main/COPYING"
  - "https://github.com/akinal5765-byte/Silverphase/blob/main/README.en.md"
  - "https://github.com/akinal5765-byte/Silverphase/releases/tag/macos-v1.4.5"
  - "https://akinal5765-byte.github.io/Silverphase/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/akinal5765-byte/Silverphase/blob/main/screenshots/app-icon.png
    credit: akinal5765-byte
    license: CC-BY-SA-4.0; Silverphase icon artwork, trademarks retained
icon: ./assets/icon.png
---

Silverphase turns a photo into a simulated film print. Open a RAW file that macOS can decode, or an already rendered image, then work through the stages of a darkroom: choose a film stock and format, set the exposure, develop the negative, and print it on a chosen paper. A final Scan stage shows the result, and slide film skips the paper.

The simulation models grain and halation at the size you export, so a crop does not enlarge them. The public catalogue has 25 standard film profiles, 9 papers and 29 experimental profiles, from Portra 400 and CineStill 800T to Acros II. Turn off Film Colour to keep your own colours and add only grain, halation or a film border.

- Export JPEG, 8-bit PNG or 16-bit TIFF, or a Cineon package with a log TIFF and viewing LUTs.
- On the Mac, work through folders, soft-proof, and build two-photo half-frame compositions.
- Lightroom Classic can hand off a JPEG or TIFF copy, and Save writes the result back.

Silverphase is an independent derivative of SpektraLab, built on the spektrafilm engine, with a shared C++ and Metal core. Processing stays on the device. Version 1.4.5 needs macOS 15 or later on Apple silicon and has eight interface languages, including English and Chinese. The DMG is ad-hoc signed and not notarized, so macOS asks for confirmation on first launch. An iPhone and iPad version is on the App Store.
