---
name: "TimeMachineEjector"
summary: "Ejects the Time Machine backup disk when a backup finishes and mounts it again when the next scheduled backup is due."
category: "Utilities"
tags:
  - backup
  - external-drives
  - menu-bar
  - automation
repository: "https://github.com/wata/TimeMachineEjector"
website: "https://github.com/wata/TimeMachineEjector"
license: "MIT"
licenseUrl: "https://github.com/wata/TimeMachineEjector/blob/main/LICENSE"
download: "https://github.com/wata/TimeMachineEjector/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "wata/tap/timemachineejector"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/wata/TimeMachineEjector"
  - "https://github.com/wata/TimeMachineEjector/blob/main/LICENSE"
  - "https://github.com/wata/TimeMachineEjector/releases/tag/1.1.0"
  - "https://github.com/wata/homebrew-tap/blob/main/Casks/timemachineejector.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/wata/TimeMachineEjector/blob/main/assets/icon.png
    credit: Wataru Nagasawa
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TimeMachineEjector watches Time Machine and ejects your external backup disk once a backup is finished. It waits until Time Machine reports that it is no longer running, so the cleanup after the copy is not cut short. The disk can then be unplugged at any moment, without the warning that a disk was not ejected properly.

Leaving the disk plugged in still works. The disk is unmounted, not powered off, and Time Machine does not mount an ejected disk on its own. So TimeMachineEjector mounts it again when a backup is due, following the frequency set in Time Machine settings, and starts the backup.

A disk icon in the menu bar shows whether the disk is connected, ejected or backing up, with progress and the time of the last backup. A Time Machine badge appears on the icon while a backup runs. Back Up Now mounts the disk and starts a backup at once, and Disable keeps the disk mounted when you need it. Other volumes on the same disk are unmounted along with it, as when you eject it in Finder.

There is nothing to configure beyond turning on Launch at Login. TimeMachineEjector needs macOS 13 or later and is a universal build. Version 1.1.0 is signed and notarized and updates itself.
