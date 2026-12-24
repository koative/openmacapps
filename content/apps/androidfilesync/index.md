---
name: "AndroidFileSync"
summary: "Browses Android phone storage from a Mac, transfers files over USB or Wi-Fi, and manages APKs."
category: "Utilities"
tags:
  - android
  - file-transfer
  - usb
  - files
  - native
alternativeTo:
  - android-file-transfer
repository: https://github.com/Santosh7017/AndroidFileSync
website: https://santosh7017.github.io/AndroidFileSync/
license: "GPL-3.0"
licenseUrl: https://github.com/Santosh7017/AndroidFileSync/blob/main/LICENSE
download: https://github.com/Santosh7017/AndroidFileSync/releases
macos: "13"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Santosh7017/AndroidFileSync
  - https://github.com/Santosh7017/AndroidFileSync/blob/main/LICENSE
  - https://github.com/Santosh7017/AndroidFileSync/releases
  - https://santosh7017.github.io/AndroidFileSync/
assets:
  - path: ./assets/icon.png
    source: https://github.com/Santosh7017/AndroidFileSync/blob/main/AndroidFileSync/AndroidFileSync/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "AndroidFileSync contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Plug in an Android phone, or scan the QR code shown on your Mac with your phone, to browse its internal storage and SD card. Drag files in from Finder and move them with copy, cut, and paste shortcuts. Tile view shows photo and video thumbnails, while Spacebar opens Quick Look previews and the preview panel plays small videos inline. Deleted items move to a recoverable trash, and duplicate uploads trigger a warning.

AndroidFileSync talks to the phone through a bundled copy of ADB, so you must turn on USB debugging in the phone's Developer Options first. Unlike Android File Transfer, AndroidFileSync supports wireless transfers over Wi-Fi as well as USB. Wireless transfers also need Android 11 or later, Wireless Debugging enabled, and both devices on the same Wi-Fi network. On the Mac, the app requires macOS 13 or later.

Several phones can connect at once through a device dropdown. Pair over Wi-Fi with a QR code, auto-discovery, or manual IP, port, and pairing code entry if auto-discovery fails. The app manager installs APK, XAPK, APKS, and split zip bundles, backs up APKs to your Mac, uninstalls user apps, and disables preinstalled apps without root access.

No cloud service or Google account is needed; transfers stay on USB or your local Wi-Fi network. For the DMG, macOS blocks the first launch until you run `xattr -cr /Applications/AndroidFileSync.app` in Terminal. The Homebrew tap avoids that step.
