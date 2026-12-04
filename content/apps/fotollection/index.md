---
name: "Fotollection"
summary: "Picks the best shots from a trip folder, stamps date and place in a film-camera style and sizes them for print kiosks."
category: "Media"
tags:
  - photography
  - photo-library
  - images
  - privacy
  - cross-platform
repository: "https://github.com/hoangphi01/fotollection"
website: "https://fotollection.org"
license: "GPL-3.0"
licenseUrl: "https://github.com/hoangphi01/fotollection/blob/main/LICENSE"
download: "https://github.com/hoangphi01/fotollection/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hoangphi01/fotollection"
  - "https://github.com/hoangphi01/fotollection/blob/main/LICENSE"
  - "https://github.com/hoangphi01/fotollection/releases/tag/v0.14.4"
  - "https://fotollection.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hoangphi01/fotollection/blob/main/src-tauri/icons/icon.icns
    credit: Fotollection contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Fotollection is for the moment after a trip when you have hundreds of photos and want twenty of them on paper. Open the trip's folder, with JPEG, iPhone HEIC or camera RAW files, and it groups bursts and similar shots and suggests the sharpest one with eyes open, giving its reasons. You keep or drop the rest with stars, flags and Lightroom's keys.

Each kept photo gets its date and place printed in the digital face of a film camera, read from the photo itself, with places looked up offline. If a camera's clock was wrong, one phone photo of the same moment corrects it.

- 21 print sizes from shops and kiosks in Europe, Japan and Korea, or your own, with a 3 mm border so the kiosk trim cuts nothing.
- Looks, LUTs and your own Lightroom presets for colour.
- Postcards with an address side, including Japanese and Korean formats filled from the postal code.
- Simple, Collage and Pro modes, depending on how much control you want.

Exports keep full quality and drop GPS data, ready for a print kiosk. There is no account or cloud, and the only network request is an update check you can turn off. The interface is in English, Vietnamese, German, Hungarian, Japanese and Korean.

Fotollection is a Tauri app with a Rust core, also built for Windows and Linux. It needs macOS 11 or later. Version 0.14.4 is a Universal DMG for Apple silicon and Intel, ad-hoc signed and not notarized, so the first launch needs Open Anyway in System Settings.
