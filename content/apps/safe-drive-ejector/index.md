---
name: "Safe Drive Ejector"
summary: "Menu bar utility that ejects external drives before sleep, closes apps holding them and remounts them on wake."
category: "Utilities"
tags:
  - external-drives
  - menu-bar
  - sleep
  - automation
repository: "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS"
website: "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS"
license: "MIT"
licenseUrl: "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS/blob/main/LICENSE"
download: "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS/releases"
macos: "12"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS"
  - "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS/blob/main/LICENSE"
  - "https://github.com/siraj-bd/Safe-Drive-Ejector-macOS/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/siraj-bd/Safe-Drive-Ejector-macOS/main/assets/AppIcon.icns"
    credit: "Siraj"
    license: "MIT; upstream app icon, trademarks retained"
---

When you close your MacBook lid with external drives attached, Safe Drive Ejector intercepts sleep, unmounts each disk before macOS cuts port power, and remounts it on wake. Before ejecting, it checks open processes with `lsof` or `fuser`. It then uses AppleScript to ask locking apps to save and close, waiting 1.5 seconds before clearing leftover locks.

The menu bar card tracks up to 10 external drives in a grid with status dots, paired with batch buttons to mount, unmount, or open selected volumes in Finder. You can inspect active file locks with Check Locks, set an idle sleep timer, or pick deep sleep to detach containers and turn off drive LEDs. A 10-second cooldown after manual unmounts stops trackpad motion from triggering a remount.

Its engine relies on `diskutil`, `IOKit`, and `osascript` without third-party Python packages, and a Python 3 CLI covers terminal use. Settings include launch at login, pre-sleep and pre-logout hooks, sound, notifications, and display zoom. Clicking Update in the card checks GitHub Releases for new versions and links to the download.

It requires macOS 12 or later on Apple silicon or Intel under the MIT license. Because it lacks a paid Apple Developer certificate, Gatekeeper blocks the first launch. Approve it under System Settings > Privacy & Security, or remove the quarantine attribute with `xattr`. You can also install the `siraj-bd/tap/safe-drive-ejector` Homebrew cask.
