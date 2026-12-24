---
name: "Nonja"
summary: "Menu bar inbox that reads macOS Notification Center in the background, groups alerts by app and opens their source."
category: "Productivity"
tags:
  - notifications
  - menu-bar
  - privacy
repository: "https://github.com/piro0919/nonja"
website: "https://nonja.kkweb.io"
license: "MIT"
licenseUrl: "https://github.com/piro0919/nonja/blob/main/LICENSE"
download: "https://github.com/piro0919/nonja/releases"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/piro0919/nonja"
  - "https://github.com/piro0919/nonja/blob/main/LICENSE"
  - "https://github.com/piro0919/nonja/releases"
  - "https://nonja.kkweb.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/piro0919/nonja/releases/download/v0.2.6/Nonja-0.2.6.dmg
    credit: Nonja contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Turn off notification banners in System Settings and check alerts in a quiet menu bar inbox on your own schedule. Nonja reads Notification Center in the background and shows a filled shuriken when alerts wait, with no numeric badges.

- Groups alerts by app instead of a single chronological stream.
- Opens the source app by pressing the underlying notification when you click a row.
- Clears an entire app group in Notification Center on English macOS; deleting one row clears it inside Nonja only.
- Expires untouched alerts using optional per-app rules saved in Application Support, while keeping everything by default.
- Displays in English unless your Mac is set to Japanese.

You need macOS 14 or later, Full Disk Access to read the database, and Accessibility to click or clear real notifications. It uses a self-signed certificate rather than an Apple Developer ID, so allow the first launch via Open Anyway in System Settings under Privacy & Security. Building from source needs the Swift Command Line Tools.

Nonja opens the Notification Center database read-only and stores rules locally as JSON. Sparkle checks once at launch for updates. The database path is undocumented and verified only on macOS 26, so a system update can break it, though Nonja reports the missing path on screen.
