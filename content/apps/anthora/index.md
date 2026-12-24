---
name: "Anthora"
summary: "A free local library for photos and videos in your own folders, with photo books, PDF export and cleanup review."
category: "Media"
tags:
  - photo-library
  - photography
  - video
  - local-first
repository: "https://github.com/barryanders/Anthora"
website: "https://barryanders.github.io/anthora/"
license: "MIT"
licenseUrl: "https://github.com/barryanders/Anthora/blob/main/LICENSE"
download: "https://github.com/barryanders/Anthora/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/barryanders/Anthora"
  - "https://github.com/barryanders/Anthora/blob/main/LICENSE"
  - "https://github.com/barryanders/Anthora/releases/latest"
  - "https://barryanders.github.io/anthora/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/barryanders/Anthora/main/Support/AnthoraIcon.icns"
    credit: "Barry Anders"
    license: "MIT; upstream app icon, trademarks retained"
---

Point Anthora at folders on your Mac to browse photos and videos while leaving the original files in place. You can assemble photo books, export them as PDFs, and review cleanup suggestions before applying any changes.

All features come free without an activation key, subscription, or donation prompt inside the app. Optional donations unlock nothing, and third-party components carry their own licenses alongside the MIT project code.

- Runs on Apple silicon Macs with macOS 14 or later.
- Prebuilt downloads use ad-hoc signing without Apple notarization.
- Building from source requires Swift 6, Node.js, and Homebrew Python 3.14 with its shared libraries.
- The source repository omits the optional face-embedding model, private deployment settings, catalogs, and media; the app builds without that model.

The app uses neutral com.anthora identifiers, so macOS may treat an update as a new app for permissions and preferences. Existing library files and media stay unchanged. Back up your own files, check cleanup suggestions before applying them, and leave personal media and library databases out of public issue reports. Run the local service on loopback only, since private-server deployment and public hosting are not included.
