---
name: "SpreadPaper"
summary: "Spreads one high-resolution image across all your monitors as a single wallpaper, including light, dark and timed sets."
category: "Utilities"
tags:
  - wallpaper
  - desktop
  - displays
  - customization
repository: https://github.com/spreadpaper/SpreadPaper
website: https://spreadpaper.app
license: "MIT"
licenseUrl: https://github.com/spreadpaper/SpreadPaper/blob/main/LICENSE
download: https://github.com/spreadpaper/SpreadPaper/releases
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/spreadpaper/SpreadPaper
  - https://github.com/spreadpaper/SpreadPaper/blob/main/LICENSE
  - https://github.com/spreadpaper/SpreadPaper/releases
  - https://spreadpaper.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/spreadpaper/SpreadPaper/main/SpreadPaper/Assets.xcassets/AppIcon.appiconset/256.png
    credit: "Robin van Baalen (SpreadPaper)"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop a panoramic photo onto a live canvas of your display layout, and SpreadPaper slices it to fit every connected monitor. You drag, zoom, or flip the image while a floating HUD adjusts the crop, and anything cut off during rendering appears dimmed. A bezel width setting lines up the picture across physical frame gaps when you run two or more displays. You can preview the result on your screens before saving it as a preset.

After the first-run wizard, press Command-N to create another wallpaper from your gallery. You can filter or search saved presets, duplicate or rename them, and reapply one in a single click.

- Static puts one image across every screen.
- Light and Dark pairs two images that follow your macOS appearance.
- Dynamic shifts a set of images on a time-of-day schedule across all displays at once.

SpreadPaper requires macOS 15 or later on Intel or Apple silicon, and works with single or multiple monitors. Because releases lack an Apple Developer ID signature, Gatekeeper blocks the first launch until you click Open Anyway in System Settings or clear the quarantine flag in Terminal. By default, the app sends anonymous usage events to PostHog US cloud. Events carry a random ID, app and macOS versions, CPU type, and display counts, without images, file names, or IP addresses. Turn off sharing in Settings under General to stop reporting and delete the ID.
