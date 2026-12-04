---
name: "LiteZip"
summary: "Native archive tool for ZIP, 7Z and TAR with encryption, split volumes, Finder actions and RAR extraction."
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
verified: "2026-11-06"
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

LiteZip creates and extracts ZIP, 7Z and TAR archives, including gzip, bzip2, xz and zstd variants, and opens RAR, ZIPX and many other formats. It can password-protect archives, split large files into volumes, and preview an archive's contents or check its integrity before extracting. Actions are available from a right-click menu in Finder and by dropping files on the menu bar icon. It suits people who want a small archiver that works without an account.

It requires macOS 13 or later and is a universal build for Apple silicon and Intel. The download is Developer ID signed and notarized. The author labels version 0.6.2 a development preview. Creating RAR archives needs the official RAR engine, which LiteZip can download from RARLAB; that engine has its own license, and the bundled third-party notices are kept with the app's assets.
