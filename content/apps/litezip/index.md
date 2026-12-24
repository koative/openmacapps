---
name: "LiteZip"
summary: "Packs and extracts ZIP, 7Z, TAR, and RAR archives with encryption, split volumes, and Finder actions."
category: "Utilities"
tags:
  - compression
  - archive
  - finder
  - file-manager
alternativeTo:
  - the-unarchiver
  - winrar
  - winzip
repository: "https://github.com/gentpan/LiteZip"
website: "https://litezip.app"
license: "MIT"
licenseUrl: "https://github.com/gentpan/LiteZip/blob/main/LICENSE"
download: "https://github.com/gentpan/LiteZip/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gentpan/LiteZip"
  - "https://github.com/gentpan/LiteZip/blob/main/LICENSE"
  - "https://github.com/gentpan/LiteZip/releases/latest"
  - "https://litezip.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gentpan/LiteZip/main/Resources/AppIcon.icns"
    credit: "LiteZip contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop files onto the menu bar icon to pack them in your selected format, or right-click in Finder to create ZIP, 7Z, TAR.GZ or RAR archives. You can bundle several items together or give each item its own archive, and create DMG and ISO images. It also extracts RAR, RAR5, ZIPX and other common compressed formats. Before extracting, you can browse the directory, search inside the archive, mount DMG or ISO images, or check integrity. To add Finder actions, turn on LiteZip Finder under Finder extensions in System Settings.

Archives can be encrypted and split into smaller volumes, with all parts placed in the same folder when extracting from the first volume. Use 7Z if you need a Chinese password; encrypted ZIP files cover letters, numbers and common symbols and require an AES-compatible extractor. Creating RAR archives needs the official RAR engine from RARLAB, which LiteZip can download or connect to on disk. That engine has a 40-day trial and requires a separate RARLAB license. Extracting RAR works out of the box.

Compared with WinRAR, LiteZip is open source under the MIT license for its own code. The app requires macOS 13 or later on Apple silicon or Intel Macs. The download is signed and notarized. The current release is a development preview whose large-scale performance testing is not yet complete. Files stay on your Mac. No account is required, and you can also check for updates or download the RAR engine from RARLAB.
