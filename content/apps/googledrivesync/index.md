---
name: "GoogleDriveSync"
summary: "Syncs chosen local folders to one or more Google Drive accounts using a bundled rclone engine."
category: "Utilities"
tags:
  - sync
  - cloud
  - menu-bar
  - backup
repository: https://github.com/saihgupr/GoogleDriveSync
website: https://github.com/saihgupr/GoogleDriveSync
license: "MIT"
licenseUrl: https://github.com/saihgupr/GoogleDriveSync/blob/main/LICENSE
download: https://github.com/saihgupr/GoogleDriveSync/releases
macos: "14"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/saihgupr/GoogleDriveSync
  - https://github.com/saihgupr/GoogleDriveSync/blob/main/LICENSE
  - https://github.com/saihgupr/GoogleDriveSync/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/saihgupr/GoogleDriveSync/main/GoogleDriveSync/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Saihgupr (GoogleDriveSync)"
    license: "MIT; upstream project asset, trademarks retained"
---

Pair specific local folders with destination paths on Google Drive so you avoid mirroring an entire Drive onto your Mac. GoogleDriveSync runs from the menu bar using a bundled rclone engine. It supports two-way sync across multiple Google accounts at once.

- Schedule syncs every 15 minutes, every few hours, or daily. Manual runs work per folder or for all.
- Exclude unwanted files and directories with rclone ignore patterns relative to the folder root, such as `node_modules/**`, `.git/**`, or `*.tmp`.
- Track live progress, transfer speeds, file counts, and error reports directly in the menu bar.
- Keep syncing external drives even when macOS remounts them under a changed volume name like `/Volumes/Drive-1`.

The app needs macOS 14 or later on Apple silicon or Intel Macs, and checks for updates on launch. Because it is not signed or notarized by Apple, Gatekeeper warns on first launch. Control-click the app and choose Open, or run `xattr -cr /Applications/GoogleDriveSync.app` if macOS says it is damaged.

The Google sign-in ID that rclone users share is being retired during 2026, so new accounts should use your own Google Cloud Console Client ID and Client Secret. Set the OAuth consent screen publishing status to In production, or Google expires sign-ins after 7 days. If a token is revoked with `invalid_grant`, reconnect from the menu bar without removing the account. Removing it deletes attached folders.
