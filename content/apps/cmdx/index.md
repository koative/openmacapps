---
name: "cmdX"
summary: "Adds Windows-style cut and move-on-paste to Finder: Cmd+X cuts files and Cmd+V moves them."
category: "Utilities"
tags:
  - finder
  - keyboard-shortcuts
  - file-manager
repository: "https://github.com/YONN2222/cmdX"
website: "https://github.com/YONN2222/cmdX"
license: "MIT"
licenseUrl: "https://github.com/YONN2222/cmdX/blob/main/LICENSE"
download: "https://github.com/YONN2222/cmdX/releases/latest"
macos: "14.6"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/YONN2222/cmdX"
  - "https://github.com/YONN2222/cmdX/blob/main/LICENSE"
  - "https://github.com/YONN2222/cmdX/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/YONN2222/cmdX/main/cmdX/Assets.xcassets/AppIcon.appiconset/1024-mac.png"
    credit: "YONN2222"
    license: "MIT; upstream app icon, trademarks retained"
---

Select a file in Finder and press Command+X to cut it. Then press Command+V in another folder to move it instead of copying. It replaces the usual Command+C and Command+Option+V sequence. Command+X still works as text cut inside Finder's rename and search fields.

- Sound feedback: play a chosen macOS system sound once Command+X finishes copying your files.
- Hideable icon: hide the menu bar icon while cmdX keeps running, then reopen the app from Applications or Spotlight to show it again.
- Permission status: check in the menu whether Accessibility access is granted; cmdX starts working without a relaunch once you enable it.
- Update schedule: check GitHub Releases for updates hourly, daily, weekly, or never.

cmdX requires macOS 14.6 or later and runs natively on both Apple silicon and Intel Macs. You need to grant Accessibility permission under System Settings > Privacy & Security > Accessibility. You can install it through the official Homebrew tap, which tracks releases more closely than the community tap. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.

It watches for shortcuts only while Finder is frontmost, without installing global hooks elsewhere. The README says there are no accounts, tracking, analytics, or data collection, and your files never leave your Mac.
