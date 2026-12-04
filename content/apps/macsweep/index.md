---
name: "MacSweep"
summary: "Scans for caches, logs, large old files and duplicates, removes apps with their leftovers and clears browser site data."
category: "Utilities"
tags:
  - disk-cleaner
  - cleanup
  - uninstaller
  - duplicates
  - storage
alternativeTo: ["cleanmymac"]
repository: "https://github.com/nihal4/macsweep"
website: "https://macsweep-app.netlify.app"
license: "MIT"
licenseUrl: "https://github.com/nihal4/macsweep/blob/main/LICENSE"
download: "https://github.com/nihal4/macsweep/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/nihal4/macsweep"
  - "https://github.com/nihal4/macsweep/blob/main/LICENSE"
  - "https://github.com/nihal4/macsweep/releases/tag/v0.3.0"
  - "https://macsweep-app.netlify.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nihal4/macsweep/releases/download/v0.3.0/MacSweep-0.3.0.zip
    credit: MacSweep contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacSweep finds disk space you can get back and shows it by category before anything is removed. Smart Scan collects caches, logs, build leftovers and the Trash in one pass, and each category opens into a file list with its own checkboxes.

- System Junk covers Xcode, npm and Gradle caches as well as downloaded machine-learning models from Hugging Face and PyTorch.
- Large and Old Files groups big files in your home folder by kind and can show only those not opened in a year.
- Duplicates compares size and content hash across Desktop, Documents, Downloads, Pictures, Movies and Music, and always keeps one copy.
- The Uninstaller lists every app with its true size, including leftovers, and leaves your own data unticked.
- Browser Cleanup works on Chrome, Brave, Edge, Arc, Vivaldi, Opera and Chromium, one site and profile at a time.
- Mac Health reads battery condition, cycle count and SSD wear from macOS.

Junk cleaning can only delete inside a fixed list of cache and log folders, so passwords, cookies, Mail and keychains stay out of reach. Apps, large files and site data go to the Trash, where Put Back still works. Only junk and browser cache are deleted outright.

Compared with CleanMyMac, MacSweep has no malware scanner and no background protection. It has no subscription either, and the only network request is an update check against GitHub at launch.

MacSweep is written in Rust and needs macOS 11 or later. The universal build runs on Apple silicon and Intel Macs. Version 0.3.0 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. It also needs Full Disk Access, which has to be granted again after each update.
