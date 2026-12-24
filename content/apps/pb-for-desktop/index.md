---
name: "PB for Desktop"
summary: "Unofficial Pushbullet desktop client that shows notifications as native alerts on macOS, Windows and Linux."
category: "Utilities"
tags:
  - pushbullet
  - notifications
  - menu-bar
repository: "https://github.com/sidneys/pb-for-desktop"
website: "https://sidneys.github.io/pb-for-desktop"
license: "MIT"
licenseUrl: "https://github.com/sidneys/pb-for-desktop/blob/master/LICENSE"
download: "https://github.com/sidneys/pb-for-desktop/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No commit since August 2020 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/sidneys/pb-for-desktop"
  - "https://github.com/sidneys/pb-for-desktop/blob/master/LICENSE"
  - "https://github.com/sidneys/pb-for-desktop/releases"
  - "https://sidneys.github.io/pb-for-desktop"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sidneys/pb-for-desktop/master/icons/mac/icon.icns"
    credit: "sidneys"
    license: "MIT; upstream app icon, trademarks retained"
---

Receive Pushbullet notifications in macOS Notification Center while this unofficial desktop client sits in your menu bar. It adds a desktop device for direct pushes, mirrors Android notifications, and displays channel icons for IFTTT, Zapier, and chat alerts.

You can filter out unwanted alerts with a portable, file-based regular expression filter. For sound, pick a built-in set or supply your own audio file in m4a, mp3, mp4, ogg, or wav format. You can send and receive SMS through an Android phone. Reply directly inside macOS notifications.

The project is not affiliated with Pushbullet, Inc., and its latest release dates back to August 2020, with the last repository push in January 2023. The README lists macOS Mojave 10.14.6 as tested, and release notes mention dark mode support for macOS 10.15. Its roadmap still leaves signed macOS binaries unchecked. Expect Gatekeeper warnings on first launch.

You sign in through Google or Facebook instead of entering an API key, and for text-based pushes the app generates thumbnails from website favicons using an external Heroku backend.
