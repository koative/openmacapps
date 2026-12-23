---
name: "Lumen"
summary: "Controls Matter bulbs, light strips and plugs from the Mac over your own network, without a vendor account or cloud."
category: "Utilities"
tags:
  - "smart-home"
  - "menu-bar"
  - "widgets"
  - "automation"
  - "local-first"
repository: "https://github.com/ozeranskii/Lumen"
website: "https://lumen.ozeranskii.dev"
license: "MIT"
licenseUrl: "https://github.com/ozeranskii/Lumen/blob/main/LICENSE"
download: "https://github.com/ozeranskii/Lumen/releases/latest"
freeDownload: true
macos: "26.2"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/ozeranskii/Lumen"
  - "https://lumen.ozeranskii.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ozeranskii/Lumen/releases/download/v2.4.0/Lumen-2.4.0.dmg
    credit: ozeranskii
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lumen switches and dims Matter lights straight from your Mac. Each light appears as a tile that glows in its current color, and opening it shows sliders for brightness, color temperature or color, depending on what the bulb supports. Commands travel over your home network, with no manufacturer's app or cloud in between.

Lights can be sorted into rooms and controlled together. Scenes such as Reading, Night Light or Sunset apply to one light or to all of them.

- Widgets and Control Center buttons work while the app is closed.
- Shortcuts and Siri can switch lights, set colors and apply scenes, which is also how you schedule them.
- You decide what a bulb does after a power cut, if it supports that setting.
- Firmware updates are looked up in the Matter registry and installed from the Mac.
- A diagnostics page lists signal strength, restarts and everything else a device reports.

A light that already belongs to Apple Home can be added with a pairing code and stays there too. Removing it from Lumen leaves the other apps alone. Rooms are Lumen's own and stay on this Mac.

Check your hardware first. Matter lights that use Thread need a border router, such as a HomePod mini or an Apple TV 4K, because Macs have no Thread radio. Zigbee bulbs only work behind a Matter bridge. The project has tested one model in particular, the Aqara LED Bulb T2. Built-in sample lights let you try the app with no hardware.

The universal build is notarized, updates itself and requires macOS 26.2 or later. It is available in English and Russian.
