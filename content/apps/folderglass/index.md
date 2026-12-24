---
name: "Folderglass"
summary: "Quick Look extension for folders in Finder: real size, file types, largest and newest files, git status and README."
category: "Utilities"
tags:
  - quick-look
  - finder
  - file-manager
  - git
repository: "https://github.com/justadityaraj/folderglass"
website: "https://dev.adityarajsingh.com/folderglass/"
license: "MIT"
licenseUrl: "https://github.com/justadityaraj/folderglass/blob/main/LICENSE"
download: "https://github.com/justadityaraj/folderglass/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/justadityaraj/folderglass"
  - "https://github.com/justadityaraj/folderglass/blob/main/LICENSE"
  - "https://github.com/justadityaraj/folderglass/releases"
  - "https://dev.adityarajsingh.com/folderglass/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/justadityaraj/folderglass/main/Resources/AppIcon.icns"
    credit: "Aditya Raj Singh"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Space on a folder in Finder to preview its full size, file-type breakdown, and largest or newest files without opening it. For Git repositories, it shows the branch, last commit, uncommitted changes, and a rendered README. Photo folders open as thumbnails, and zip archives and Markdown files preview too.

Scans stop after 15 seconds or one million items so huge folders stay responsive, showing whatever was counted so far. macOS also blocks access to Mail, Messages, cloud-drive folders, and other app data, so Folderglass skips those instead of prompting. Because macOS runs one Quick Look extension per file type, disable competing folder previews in System Settings if another one appears.

You can install Folderglass from Homebrew, which builds from source and needs Xcode Command Line Tools or Xcode 16 or later, or download a release. Open the app once to enable the extension. Settings let you show hidden files, pick a starting tab, tune scan duration, count only top-level items on network drives, and reset Quick Look.

Folderglass requires macOS 14 or later on Apple silicon or Intel and ships in English and Simplified Chinese. Releases from 0.1.3 on are notarized under the Apple Developer account of Swagloop Ventures Private Limited. The Quick Look extension is read-only, uses no network, and collects no analytics, while the app checks GitHub for updates on launch unless you disable that check.
