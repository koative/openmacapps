---
name: 'Purge'
summary: "Finds and clears caches, developer build folders, and junk files on your Mac with safety labels and Trash-first removal."
category: 'Utilities'
tags:
  - cleanup
  - storage
  - maintenance
  - disk-usage
  - disk-cleaner
alternativeTo:
  - cleanmymac
  - ccleaner
repository: https://github.com/jithin-sabu/purge-app
website: https://purgemac.com/
license: MIT
licenseUrl: https://github.com/jithin-sabu/purge-app/blob/main/LICENSE
download: https://github.com/jithin-sabu/purge-app/releases
macos: "13"
arch: both
freeDownload: true
homebrew: "purge"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/jithin-sabu/purge-app
  - https://github.com/jithin-sabu/purge-app/blob/main/LICENSE
  - https://github.com/jithin-sabu/purge-app/releases
  - https://purgemac.com/
  - https://formulae.brew.sh/cask/purge
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/jithin-sabu/purge-app/main/Assets/purge-iOS-Default-1024x1024%401x.png
    credit: 'Jithin Sabu (Purge)'
    license: 'MIT repository asset; Purge name and icon retained by the project'
---

Before you delete random folders to reclaim disk space, scan your Mac to see what each cache and build artifact actually is. Purge groups findings into App Caches, Dev Tools, Large Files, and an App Uninstaller, tagging each row as Safe to Clean or Check First with a plain-language note. Unlike CleanMyMac, Purge is free and open source. Folders it does not recognize never appear on the list.

Files and folders go to the Trash by default, and Purge never empties it. A few items are deleted permanently instead: iOS simulators, Xcode's Metal Toolchain, Time Machine local snapshots, Apple Intelligence models on macOS 27, and package-managed CLI tools. An optional Delete Now setting, which needs Full Disk Access, permanently removes only what that run trashed. Scheduled cleans handle Safe to Clean items the next time you open Purge, never in the background.

Purge runs on macOS 13 or later on Apple silicon and Intel Macs, and the app is notarized by Apple. Without Full Disk Access, it scans only App Caches and Dev Tools; grant access to include Large Files, App Store caches, and app leftovers. A root helper for admin-installed apps stays off until you enable it.

Scanning and cleaning stay entirely on your Mac with no uploads and no AI. Purge goes online once a day only to check for updates, sending its version number; you can turn that off in Settings.
