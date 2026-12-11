---
name: "GDrive Backup Tiger"
summary: "Backs up Google Drive to an external disk or NAS on a schedule, with earlier versions kept and restores checked."
category: "Utilities"
tags:
  - backup
  - cloud-storage
  - sync
  - files
  - cross-platform
repository: "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup"
website: "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup"
license: "MIT"
licenseUrl: "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup/blob/main/LICENSE"
download: "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
homebrew: "alexandersmyslowski/tap/gdrive-backup-tiger"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup"
  - "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup/blob/main/LICENSE"
  - "https://github.com/AlexanderSmyslowski/gdrive-tiger-backup/releases/latest"
  - "https://github.com/AlexanderSmyslowski/homebrew-tap"
  - "https://rclone.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AlexanderSmyslowski/gdrive-tiger-backup/blob/HEAD/docs/images/app-icon.png
    credit: GDrive Backup Tiger contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

GDrive Backup Tiger keeps a separate copy of your Google Drive on a disk or NAS that you own. Google Drive for desktop syncs both ways, so a folder deleted by mistake or files encrypted by ransomware reach the cloud copy too. This app reads Drive only and writes the backup elsewhere, where those changes cannot follow.

You click Set up backup, connect Google, pick an external APFS disk or an SMB share and a schedule, and save. Connecting walks you once through creating your own Google access client in the Google Cloud console, which takes a few minutes, because Google is retiring the shared client built into rclone.

- Backups run daily, at login or by hand, and missed runs are caught up.
- Earlier versions of changed and deleted files are kept, and restores check that the file arrived intact.
- The overview names each NAS and drive and shows its last completed backup.
- A run stops cleanly when a NAS disappears or a copy stalls, and it never writes to the wrong disk.
- Google Docs, Sheets and Slides are exported to Office formats, and rclone crypt can encrypt the copy.

The copy engine is rclone, which the installer includes along with jq, so Homebrew is not required. You can switch the look between a modern style and one modelled on Mac OS X 10.4 Tiger. The interface comes in English, German, French, Spanish, Japanese, Cantonese and Korean. It requires macOS 13 Ventura or later and installs a Universal app. The installer package is unsigned, so macOS asks you to allow it under Privacy and Security first. A Linux edition runs from the command line.
