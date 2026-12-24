---
name: Kiwix
summary: "Reads Wikipedia and other websites offline from compressed ZIM archives downloaded to your Mac."
category: Education
tags:
  - offline
  - reference
  - reading
  - cross-platform
repository: https://github.com/kiwix/kiwix-apple
website: https://www.kiwix.org
license: GPL-3.0-or-later
licenseUrl: https://github.com/kiwix/kiwix-apple/blob/main/LICENSE
download: https://apps.apple.com/us/app/kiwix/id997079563
arch: both
freeDownload: true
homebrew: "kiwix"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kiwix/kiwix-apple
  - https://github.com/kiwix/kiwix-apple/blob/main/LICENSE
  - https://github.com/kiwix/kiwix-apple/blob/main/README.md
  - https://apps.apple.com/us/app/kiwix/id997079563
  - https://download.kiwix.org/release/kiwix-macos/
  - https://formulae.brew.sh/cask/kiwix
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kiwix/kiwix-apple/main/Support/Assets.xcassets/AppIcon.appiconset/512-mac.png
    credit: Kiwix
    license: GPL-3.0-or-later repository asset; Kiwix name and logo retained by the project
---

Download a compressed ZIM archive once, and you can read Wikipedia and other websites offline from local storage. This repository covers both the iOS and macOS versions of Kiwix, released under the GPL-3.0-or-later license.

- Opens ZIM archives, a compressed open format that carries web content and metadata.
- Warns about remaining disk space when downloading archives and keeps the language filter visible while searching.
- Uses your system preferred languages on a fresh install and supports file inputs in ZIM content via a macOS file picker.
- Runs on both Intel (`x86_64`) and Apple silicon (`arm64`) Macs.
- Installs from the Mac App Store or as a direct DMG download.

Recent releases support the three latest major versions of macOS, while older releases stay on the Mac App Store for older systems. ZIM files that contain video require Kiwix 3.4.0 and macOS 14.0 or later to work properly; older macOS versions lack full support for the open video formats those archives use.

Nightly builds are published as signed, notarized downloads, and the app includes optional donation support. Building from source requires a free Apple Developer account, Homebrew, Xcode, and XcodeGen to generate the project files.
