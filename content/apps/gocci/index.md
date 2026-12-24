---
name: "Gocci"
summary: "Shows one Google Drive account in Finder through File Provider, storing downloaded files on a disk you choose."
category: "Internet"
tags:
  - cloud-storage
  - finder
  - menu-bar
  - files
repository: "https://github.com/piro0919/gocci"
website: "https://gocci.kkweb.io/"
license: "MIT"
licenseUrl: "https://github.com/piro0919/gocci/blob/main/LICENSE"
download: "https://github.com/piro0919/gocci/releases"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/piro0919/gocci"
  - "https://github.com/piro0919/gocci/blob/main/LICENSE"
  - "https://github.com/piro0919/gocci/releases"
  - "https://gocci.kkweb.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/piro0919/gocci/releases/download/v1.1.5/Gocci-1.1.5.dmg
    credit: Gocci contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When your startup disk is too small for Google Drive, Gocci puts one Drive account in Finder and keeps downloaded files on a disk you choose, including an external drive. It registers with macOS File Provider like iCloud Drive, so Finder tracks cloud badges and Remove Download natively without kernel extensions or a mounted volume.

Under the hood, Gocci runs `rclone rcd` and connects through your browser. It checks recently viewed folders once a minute for remote changes. Before saving edits, it checks size and modification time and uploads conflicting versions side by side instead of overwriting.

- Opening a folder lists names and sizes only, and thumbnails load without downloading the file.
- Reading part of a large file fetches only that section instead of pulling the whole file.
- Set a storage limit to clear the oldest downloaded copies first, or remove them manually in Finder or Settings.
- Moving items to the Trash deletes them from Drive; rclone sends deletions to Drive's trash by default for recovery at drive.google.com.

Gocci needs Apple silicon and macOS 14 or later; storing downloads on an external disk requires macOS 15 or later. Builds are ad-hoc signed, so approve the first launch in System Settings under Privacy & Security. You must create a Google Cloud client ID and secret because rclone's shared ID is being retired during 2026. Gocci writes those credentials directly into your rclone remote.
