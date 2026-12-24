---
name: "LittleClean"
summary: "Cleaner that uninstalls apps with their leftovers and caches, and tracks developer tools such as Homebrew and Node.js."
category: "Utilities"
tags:
  - cleanup
  - disk-usage
  - developer-utilities
repository: "https://github.com/leibnizli/LittleClean"
website: "https://arayofsunshine.dev/littleclean"
license: "MIT"
licenseUrl: "https://github.com/leibnizli/LittleClean/blob/main/LICENSE"
download: "https://github.com/leibnizli/LittleClean/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/leibnizli/LittleClean"
  - "https://github.com/leibnizli/LittleClean/blob/main/LICENSE"
  - "https://github.com/leibnizli/LittleClean/releases/tag/1.9.1"
  - "https://arayofsunshine.dev/littleclean"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/leibnizli/LittleClean/main/LittleClean/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "LittleClean contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When an app leaves caches, preferences and helper files behind, LittleClean removes the bundle and its leftovers together by moving them to the Trash. Running apps are quit first, and Homebrew Cask and Setapp entries are labeled. After launching the app once, you can also select `.app` bundles in Finder and choose Services then Uninstall with LittleClean, unchecking any leftover files you want to keep.

The cleanup view clears the Trash, system logs, saved app states, Chrome caches, and orphaned app leftovers, containers and extensions. It also clears Xcode DerivedData, unavailable simulators, and developer tool caches such as npm, Cargo and Gradle; Extension Leftovers skips Safari's own data. An optional entry removes TTL system diagnostic logs after administrator authentication; it starts unchecked, and removed records cannot be restored. A separate read-only Deep Analysis mode inspects Xcode Archives, Homebrew, MacPorts, Node.js version managers and global packages across Python, Rust, Ruby, Go and JavaScript without deleting anything.

LittleClean requires macOS 14 or later and needs Full Disk Access for deeper scans and cleanup. An optional background helper enables Touch ID for protected files; it is off by default and falls back to the password dialog. Scanning and Deep Analysis never ask for authentication. The interface is available in English and Simplified Chinese, and the app checks GitHub for newer releases.
