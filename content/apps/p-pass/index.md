---
name: "P-Pass"
summary: "Backs up family phones' photos to a folder on a computer at home, with no cloud storage and no account."
category: "Utilities"
tags:
  - backup
  - photos
  - photo-library
  - iphone
  - android
  - self-hosted
  - local-first
  - cross-platform
alternativeTo:
  - google-photos
repository: "https://github.com/hawkeye-xb/P-Pass"
website: "https://p-pass.hawkeye-xb.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/hawkeye-xb/P-Pass/blob/main/LICENSE"
download: "https://github.com/hawkeye-xb/P-Pass/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hawkeye-xb/P-Pass"
  - "https://github.com/hawkeye-xb/P-Pass/blob/main/LICENSE"
  - "https://github.com/hawkeye-xb/P-Pass/releases/tag/v2026.12.2"
  - "https://p-pass.hawkeye-xb.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hawkeye-xb/P-Pass/blob/main/apps/desktop/src-tauri/icons/icon.icns
    credit: hawkeye-xb
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

P-Pass turns a Mac or Windows PC at home into the place where your family's phone photos land. You pick a folder for the originals, start the background service, and each iPhone or Android phone pairs by scanning a QR code shown on the computer.

Pairing ends with a six-digit code: the phone shows it, you type it on the computer and click Allow. Each phone then chooses which albums to back up, starting from today or including older photos. Files are stored as plain originals in the folder you picked, so they stay readable without the app. Google Photos uploads to a Google Account instead, where storage is shared with Gmail and Drive.

- Android phones back up whenever P-Pass is open, and an optional background mode runs on Wi-Fi when the battery is not low.
- iPhones back up while the app is open; iOS decides when to continue in the background.
- Every paired device can browse one shared family timeline.
- Photos travel between the phones and the computer without a cloud storage service or an account.

The core is written in Rust and handles duplicate detection, HEIC and JPEG thumbnails, and EXIF dates. The phone apps are listed on the project's download table alongside the desktop builds. The desktop app's interface comes in English and Chinese.

The Mac download is a notarized disk image for Apple silicon that needs macOS 13 or later. The releases page also lists rolling dogfood and test-channel tags. Those are test builds, so everyday use should stay on the release marked latest.
