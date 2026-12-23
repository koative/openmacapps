---
name: "MacGauge"
summary: "Shows temperature and fan speed in the menu bar and sets the fans by hand or along a curve."
category: "Utilities"
tags:
  - temperature
  - system-monitor
  - system-monitoring
  - menu-bar
  - hardware
  - cpu
alternativeTo:
  - macs-fan-control
  - istat-menus
repository: "https://github.com/StevenACZ/MacGauge"
website: "https://macgauge.stevenacz.com/"
license: "MIT"
licenseUrl: "https://github.com/StevenACZ/MacGauge/blob/main/LICENSE"
download: "https://github.com/StevenACZ/MacGauge/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
homebrew: "stevenacz/tap/macgauge"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/StevenACZ/MacGauge"
  - "https://github.com/StevenACZ/MacGauge/blob/main/LICENSE"
  - "https://github.com/StevenACZ/MacGauge/releases/tag/v1.7.4"
  - "https://github.com/StevenACZ/MacGauge/blob/main/docs/how-it-works.md"
  - "https://github.com/StevenACZ/MacGauge/blob/main/docs/cli-and-safety.md"
  - "https://macgauge.stevenacz.com/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/StevenACZ/MacGauge/releases/download/v1.7.4/MacGauge-v1.7.4.zip"
    credit: "Steven Coaila (StevenACZ)"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

The menu bar shows the chip temperature and the speed of every fan. Open MacGauge to take over from macOS: set one percentage for all fans, or draw a curve that ties fan speed to temperature and let it run. After each change it reads the fan speed back, and it warns you if macOS has taken control again.

Modules for processor, memory and network can join the menu bar, each with a small live chart and a panel of details. Colors, spacing and chart length can be set for each one.

Macs Fan Control has the same two modes and also runs on Intel Macs and Windows. MacGauge is only for Apple silicon and puts the processor, memory and network readings in the same app. iStat Menus shows many more kinds of data.

Before you use the fan control, keep in mind:

- Running fans too slowly can interfere with cooling and, at worst, damage the Mac. Return to automatic control when you are done.
- It needs a helper with administrator rights, which you authorize once in Settings. macOS may ask you to allow it under Login Items as well.
- On a MacBook Air, which has no fan, only the readings are available.

Monitoring alone needs no permission. The app has no analytics or account. It contacts GitHub for updates every 30 minutes, unless you turn that off, and the ipify service to show your public IP address when you open the network panel.

Version 1.7.4 is notarized and needs macOS 13 or later on Apple silicon. The interface is in English and Spanish.
