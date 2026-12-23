---
name: "CleanMac"
summary: "Shows what fills your disk and removes junk, duplicates, large files and old apps, with a way back."
category: "Utilities"
tags:
  - disk-cleaner
  - disk-usage
  - storage
  - duplicates
  - uninstaller
  - docker
alternativeTo:
  - cleanmymac
  - daisydisk
  - ccleaner
repository: "https://github.com/kadirmertabatay/clean-mac"
website: "https://github.com/kadirmertabatay/clean-mac"
license: "MIT"
licenseUrl: "https://github.com/kadirmertabatay/clean-mac/blob/main/LICENSE"
download: "https://github.com/kadirmertabatay/clean-mac/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/kadirmertabatay/clean-mac"
  - "https://github.com/kadirmertabatay/clean-mac/blob/main/LICENSE"
  - "https://github.com/kadirmertabatay/clean-mac/releases/tag/v1.0.1"
  - "https://github.com/kadirmertabatay/clean-mac/blob/main/docs/features.md"
  - "https://github.com/kadirmertabatay/clean-mac/blob/main/docs/safety.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kadirmertabatay/clean-mac/releases/download/v1.0.1/CleanMac.dmg
    credit: CleanMac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Run a scan and CleanMac lists what takes up space, why it is there and what happens if you remove it. Before a cleanup you can name apps and folders that must not be touched. Removed items go to the Trash by default and can be put back from a history screen.

- Junk: caches, logs, Xcode data, installers and iPhone backups, each with a safety label
- Duplicates: files compared by content, where at least one copy always stays
- Similar photos: burst shots and re-saved copies, compared on the Mac
- Large files: sorted by size or by how long they have been unused
- Apps: uninstalls an app with the files it left in the Library folder
- Docker and developer folders, such as unused images and old `node_modules`

A folder view draws the disk as a list, a donut chart or a treemap. Because each scan is saved, another screen can show which folders have grown since the last one.

CleanMyMac also scans for malware, which CleanMac does not. In return CleanMac is open source and makes no network requests at all.

Scheduled rules prepare a preview and wait for your approval. Full Disk Access is optional, but without it the Trash, Mail and backups cannot be measured. Deleting local Time Machine snapshots asks for an administrator password.

CleanMac needs macOS 14 or later and is a universal app. It is ad-hoc signed and not notarized, so the first launch has to be allowed in Privacy & Security. The interface is in English and Turkish.
