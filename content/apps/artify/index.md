---
name: "Artify"
summary: "Sets desktop wallpapers from 18th-century WikiArt paintings, sized to your screen and updated daily."
category: "Media"
tags:
  - wallpaper
  - images
  - desktop
repository: "https://github.com/NghiaTranUIT/artify-macos"
website: "https://github.com/NghiaTranUIT/artify-macos"
license: "LGPL-3.0"
licenseUrl: "https://github.com/NghiaTranUIT/artify-macos/blob/master/LICENSE"
download: "https://github.com/NghiaTranUIT/artify-macos/releases"
macos: "10.11"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release since October 2018 and no commit since March 2019, as checked on 2026-11-06."
icon: "./assets/icon.png"
sources:
  - "https://github.com/NghiaTranUIT/artify-macos"
  - "https://github.com/NghiaTranUIT/artify-macos/blob/master/LICENSE"
  - "https://github.com/NghiaTranUIT/artify-macos/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/NghiaTranUIT/artify-macos/master/Artify/Artify/Resources/Assets/Assets.xcassets/AppIcon.appiconset/icon_512%402x.png"
    credit: "Nghia Tran (Artify)"
    license: "LGPL-3.0; upstream app icon, trademarks retained"
---

Open your Mac to a different hand-picked painting each day without hunting for wallpapers. Artify fetches featured 18th-century artwork from WikiArt through its backend, builds a wallpaper sized to your display, and caches it locally. To fill your screen, it centers the painting with a shadow over a Gaussian-blurred, scaled copy of the same image.

On-demand selection by style or artist is marked as coming soon. You get the daily featured image. Running Artify requires Artify Core, a separate Go backend server, and building from source requires starting that server before running pod install.

The app runs on macOS 10.11 or later. It is free under the LGPL-3.0 license. Its last release appeared in October 2018, and the repository last received commits in March 2019, relying on the Artify Core backend for artwork sourced from WikiArt and including Sparkle among its libraries.
