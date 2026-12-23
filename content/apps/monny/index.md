---
name: "Monny"
summary: "Menu bar monitor for CPU, memory, disk, network and battery, with a battery charge limit on macOS 26.4 or later."
category: "Utilities"
tags:
  - system-monitor
  - menu-bar
  - battery
  - monitoring
alternativeTo:
  - istat-menus
repository: "https://github.com/Blinks44/monny"
website: "https://monny.moduix.dev"
license: "MIT"
licenseUrl: "https://github.com/Blinks44/monny/blob/main/LICENSE"
download: "https://github.com/Blinks44/monny/releases"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Blinks44/monny"
  - "https://github.com/Blinks44/monny/blob/main/LICENSE"
  - "https://github.com/Blinks44/monny/releases"
  - "https://monny.moduix.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Blinks44/monny/releases/download/v1.5.0/Monny.dmg"
    credit: "Monny contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Monny shows CPU, memory, disk, network, core and battery readings in a menu bar popover, with a dashboard window for history charts, top processes and temperature sensors. Its battery control sets the macOS charge limit between 80 and 100 percent, so macOS keeps enforcing it after Monny quits. Readings stay on the Mac, and the app has no account, analytics or telemetry. It suits people who want a compact status display and a way to limit battery wear.

It requires an Apple silicon Mac running macOS 15 or later; Intel Macs are not supported. The charge limit needs a Mac with a battery and macOS 26.4 or later. The build is signed with an Apple Development certificate and is not notarized, so the first launch has to be allowed under System Settings > Privacy & Security with Open Anyway. The optional AI usage limits are off by default and contact the providers you enable.
