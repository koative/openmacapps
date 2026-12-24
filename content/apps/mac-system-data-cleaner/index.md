---
name: "Mac System Data Cleaner"
summary: "Finds caches and leftovers in macOS System Data, from removed apps too, and can move them to the Trash."
category: "Utilities"
tags:
  - disk-cleaner
  - cleanup
  - storage
alternativeTo:
  - cleanmymac
repository: "https://github.com/prabch/Mac-SysData-Cleaner"
website: "https://github.com/prabch/Mac-SysData-Cleaner"
license: "GPL-3.0"
licenseUrl: "https://github.com/prabch/Mac-SysData-Cleaner/blob/main/LICENSE"
download: "https://github.com/prabch/Mac-SysData-Cleaner/releases/latest"
macos: "12.4"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/prabch/Mac-SysData-Cleaner"
  - "https://github.com/prabch/Mac-SysData-Cleaner/blob/main/LICENSE"
  - "https://github.com/prabch/Mac-SysData-Cleaner/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/prabch/Mac-SysData-Cleaner/releases/download/v1.2/Mac-SysData-Cleaner.dmg"
    credit: "prabch"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Reclaim storage buried in macOS System Data by scanning for caches, hidden files, and leftovers from removed apps. Mac System Data Cleaner replaces scattered terminal commands with a searchable list you can inspect before deleting anything.

If you spot an unfamiliar file name, a built-in button runs a Google search so you can check what it does first. Selected files move to the Trash instead of disappearing right away, so you can test whether your apps still work and restore anything you need. Trash handling covers mounted volumes, system fallback paths, and iCloud.

The app needs macOS 12.4 or later and runs on both Apple silicon and Intel Macs. Unlike CleanMyMac, it is open source under the GPL-3.0 license. The developer warns to use it with caution, research unknown files, and keep using the Trash until you are sure. Releases are signed with a Developer ID and notarized.
