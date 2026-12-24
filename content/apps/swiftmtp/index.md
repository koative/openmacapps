---
name: "SwiftMTP"
summary: "Browses and transfers files between a Mac and Android devices over MTP with drag and drop and no USB debugging."
category: "Utilities"
tags:
  - android
  - file-transfer
  - files
alternativeTo:
  - android-file-transfer
repository: "https://github.com/Neighbor-Z/SwiftMTP"
website: "https://neighbor-z.github.io/swiftmtp-website"
license: "GPL-2.0"
licenseUrl: "https://github.com/Neighbor-Z/SwiftMTP/blob/main/LICENSE"
download: "https://github.com/Neighbor-Z/SwiftMTP/releases/latest"
macos: "12"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Neighbor-Z/SwiftMTP"
  - "https://github.com/Neighbor-Z/SwiftMTP/blob/main/LICENSE"
  - "https://github.com/Neighbor-Z/SwiftMTP/releases"
  - "https://neighbor-z.github.io/swiftmtp-website"
  - "https://apps.apple.com/us/app/swiftmtp/id6802688224"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Neighbor-Z/SwiftMTP/releases/download/v1.3.2/SwiftMTP-1.3.2.dmg
    credit: SwiftMTP contributors
    license: GPL-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Connect an Android phone or camera over USB and move files onto your Mac without enabling ADB or USB debugging. SwiftMTP handles transfers over the Media Transfer Protocol, using icon and gallery views alongside Quick Look previews when you press spacebar.

- Drag and drop files in both directions, paste to import, select multiple items for export, and cancel active transfers.
- Create folders, rename files, and delete items directly on the connected device, or bookmark folders as favorites.
- Search with plain-language queries such as photos from last week, and review device info for hardware and connection insights.
- Share files from Finder or script MTP tasks using the bundled swiftmtp-cli tool inside the app bundle.
- Install with Homebrew or a release download, or build from source in Xcode 15.0 or later.

SwiftMTP needs macOS 12.0 or later. It lacks a paid Apple developer signature, so macOS blocks the first launch until you allow it in System Settings under Privacy and Security, or clear quarantine with `sudo xattr -rd com.apple.quarantine /Applications/SwiftMTP.app`. The README points to a separate privacy document for details on its AI features.

If a connection fails with LIBUSB_ERROR_NOT_FOUND, another app may hold the USB session. Quit Preview, Image Capture, and Android File Transfer, plus its background agent in Activity Monitor, then reconnect the device.
