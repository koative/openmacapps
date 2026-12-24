---
name: "Uninstally"
summary: "Removes apps and their leftover files by bundle ID, from its own window or a Finder right-click menu."
category: "Utilities"
tags:
  - uninstaller
  - cleanup
  - finder
  - files
alternativeTo:
  - appcleaner
  - revo-uninstaller
repository: "https://github.com/gostonx/uninstally"
website: "https://github.com/gostonx/uninstally"
license: "MIT"
licenseUrl: "https://github.com/gostonx/uninstally/blob/main/LICENSE"
download: "https://github.com/gostonx/uninstally/releases"
macos: "14"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gostonx/uninstally"
  - "https://github.com/gostonx/uninstally/blob/main/LICENSE"
  - "https://github.com/gostonx/uninstally/releases"
  - "https://github.com/gostonx/uninstally/blob/main/CHANGELOG.md"
  - "https://freemacsoft.net/appcleaner/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Uninstally showing a grid of installed apps with eight selected for uninstall and the space they would free."
    source: "https://github.com/gostonx/uninstally/blob/26ac1a0e967c0effac390122ef4f1ab8f61409a1/docs/screenshot-4.png"
    credit: "Uninstally contributors"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gostonx/uninstally/main/Uninstally/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Codenta"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/gostonx/uninstally/blob/26ac1a0e967c0effac390122ef4f1ab8f61409a1/docs/screenshot-4.png"
    credit: "Uninstally contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
---

Uninstally finds the files an app leaves around your Mac and removes them along with the app. It searches by bundle identifier, covering preferences, caches, containers, logs and saved state, then shows what it found. You decide what goes. Items move to the Trash by default, or you can choose to delete them permanently.

You can start from the main window or right-click an app in Finder. Other tools sit alongside:

- Batch removal of several apps at once
- A scan for leftovers from apps you dragged to the Trash earlier
- Listing and uninstalling Homebrew casks and formulae
- A history of recent removals, with restore for items still in the Trash
- Collections that group apps into your own tabs

AppCleaner covers the basic job of dropping an app and deleting its files. Uninstally adds Homebrew packages and an uninstall history to that.

macOS 14 or later is required. Turn on the Finder extension under Login Items & Extensions to get the right-click item, and grant Full Disk Access if you want /Library scanned. The project's troubleshooting notes cover Gatekeeper blocking the first launch; right-clicking the app and choosing Open gets past it. The developer says it needs no account, sends no analytics and keeps history on the Mac.
