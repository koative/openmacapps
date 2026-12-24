---
name: "Moler"
summary: "Wraps the Mole disk cleaner in a Swift interface to clear caches, purge build leftovers, and map disk usage."
category: "Utilities"
tags:
  - disk-cleaner
  - cleanup
  - disk-usage
alternativeTo:
  - cleanmymac
repository: "https://github.com/niyongsheng/moler"
website: "https://moler.looplooptech.com/"
license: "MIT"
licenseUrl: "https://github.com/niyongsheng/moler/blob/main/LICENSE"
download: "https://github.com/niyongsheng/moler/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/niyongsheng/moler"
  - "https://github.com/niyongsheng/moler/blob/main/LICENSE"
  - "https://github.com/niyongsheng/moler/releases/latest"
  - "https://moler.looplooptech.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/niyongsheng/moler/releases/download/v0.3.0/Moler-0.3.0.dmg
    credit: Moler contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Reclaim disk space by scanning directories, clearing caches, and deleting old build leftovers from Xcode, Gradle, and CocoaPods, while an Overview screen displays a system health score with CPU, memory, network, and disk metrics. Clean reviews files before deletion. Optimize refreshes system caches and services with a dry-run preview. You can also view a color-coded disk usage treemap and uninstall apps with their sizes shown.

Moler is an MIT-licensed open-source alternative to CleanMyMac, built as a native Swift front end for the Mole command-line tool. That dependency matters. The `mo` CLI is not bundled and must be installed separately with `brew install mole`.

Moler requires macOS 14 or later and ships a universal installer for Apple silicon and Intel Macs. You can install the app with Homebrew using `brew install --cask niyongsheng/moler/moler`. The README instructs clearing the quarantine attribute with `sudo xattr -rd com.apple.quarantine /Applications/Moler.app` before first launch. Moler also includes an in-app update check, download, and install flow.
