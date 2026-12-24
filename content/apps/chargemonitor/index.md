---
name: "ChargeMonitor"
summary: "Menu-bar battery panel with charging power, cycle count and time remaining, plus the apps that use significant energy."
category: "Utilities"
tags:
  - battery
  - menu-bar
  - system-monitoring
  - power
repository: "https://github.com/CrashSystemZ/ChargeMonitor"
website: "https://github.com/CrashSystemZ/ChargeMonitor"
license: "MIT"
licenseUrl: "https://github.com/CrashSystemZ/ChargeMonitor/blob/main/LICENSE"
download: "https://github.com/CrashSystemZ/ChargeMonitor/releases/latest"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/CrashSystemZ/ChargeMonitor"
  - "https://github.com/CrashSystemZ/ChargeMonitor/blob/main/LICENSE"
  - "https://github.com/CrashSystemZ/ChargeMonitor/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/CrashSystemZ/ChargeMonitor/releases/download/v1.2.0/ChargeMonitor.dmg
    credit: ChargeMonitor contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Click the battery percentage in your menu bar to see charging wattage, fast-charging status, power draw, cycle count, and time to full or discharge. When available, the popover shows the power source, adapter name, and manufacturer. It also includes shortcuts to Battery Settings and update checks.

The main caveat is the Using Significant Energy list, which is a heuristic rather than exact system telemetry. It combines CPU time, wakeups, and disk activity with an exponential moving average, maps processes to apps, and filters out some system processes. Time to full appears only while charging when macOS supplies it.

ChargeMonitor reads from system power sources and the smart battery interface, runs with no Dock icon, and needs no extra permissions. It supports Apple silicon and Intel Macs and can be installed with the Homebrew cask `CrashSystemZ/chargemonitor/chargemonitor`.

According to the developer, no data leaves for external servers; update checks contact only the public GitHub Releases API with no personal data.
