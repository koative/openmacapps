---
name: "MacSense"
summary: "Shows CPU, memory, GPU, battery, temperatures, fans, storage and network for your Mac in one window and the menu bar."
category: "Utilities"
tags:
  - system-monitor
  - system-monitoring
  - monitoring
  - hardware
  - menu-bar
alternativeTo:
  - istat-menus
repository: "https://github.com/behruzinho/MacSense"
website: "https://github.com/behruzinho/MacSense"
license: "MIT"
licenseUrl: "https://github.com/behruzinho/MacSense/blob/main/LICENSE"
download: "https://github.com/behruzinho/MacSense/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/behruzinho/MacSense"
  - "https://github.com/behruzinho/MacSense/blob/main/LICENSE"
  - "https://github.com/behruzinho/MacSense/releases/tag/v0.3.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/behruzinho/MacSense/releases/download/v0.3.0/MacSense-0.3.0-arm64.zip
    credit: MacSense contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacSense gathers your Mac's live readings into one dashboard. Open it and the overview shows compact charts for processor, memory, graphics, battery and network next to the hardware details, and a menu bar item can carry one chosen metric.

Each area has its own page. CPU shows per-core load and the active processes. Memory covers wired and compressed memory, file cache, pressure and swap. The battery page reads charge, health, cycles, temperature, voltage and power, and the cooling page lists fan speeds and temperature sensors from the SMC without changing them. Storage shows the APFS layout, live read and write rates, a speed test and basic SMART data.

- An applications page sizes each app together with its related files and containers.
- A cleanup scan finds caches, logs, developer data, old installers and disk images.
- A startup page lists launch agents and login settings.
- Panels, themes, refresh intervals and a plain-text report export.

Fans stay under macOS control, and detailed NVMe SMART needs a separately installed `smartctl`. Readings a model does not expose are marked unavailable.

iStat Menus spreads these readings across many menu bar items. MacSense puts them in a single window, with only one menu bar figure. The interface is in English, Russian, Simplified Chinese, Spanish and German.

Version 0.3.0 needs macOS 14 or later. Separate Apple silicon and Intel downloads are signed and notarized.
