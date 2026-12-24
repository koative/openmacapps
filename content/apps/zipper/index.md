---
name: "Zipper"
summary: "Archive tool that creates zip and 7z files with exclusions and encryption, and extracts zip, rar and 7z."
category: "Utilities"
tags:
  - archives
  - compression
  - files
  - the-unarchiver
  - winzip
alternativeTo:
  - the-unarchiver
repository: "https://github.com/kshah00/zipper"
website: "https://github.com/kshah00/zipper"
license: "MIT"
licenseUrl: "https://github.com/kshah00/zipper/blob/main/LICENSE"
download: "https://github.com/kshah00/zipper/releases"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kshah00/zipper"
  - "https://github.com/kshah00/zipper/blob/main/LICENSE"
  - "https://github.com/kshah00/zipper/releases/tag/v1.0.1"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kshah00/zipper/main/Sources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Krish Shah"
    license: "MIT; upstream app icon, trademarks retained"
---

Select files and folders to package into an encrypted zip or 7z archive, leaving out specific items or anything listed in a `.gitignore` file. Zipper extracts zip, rar, and 7z archives as well, giving you one SwiftUI app for both packing and unpacking. Unlike The Unarchiver, it also creates archives.

The main limit is format direction: Zipper extracts rar files, but it only exports zip and 7z archives, not rar. The `.gitignore` exclusion feature also applies only when creating a zip.

Zipper requires macOS 13 or later and runs on both Intel and Apple silicon Macs. Alongside the GitHub release disk image, you can install it from the Mac App Store or with Homebrew using the third-party tap command `brew install --cask kshah00/tap/zipper`. Its latest release fixes window management when extracting files and is licensed under the MIT License.
