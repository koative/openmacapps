---
name: "FixStat"
summary: "Menu bar monitor and hardware check for Mac repair, with per-model sensor names, battery cell data, SSD health and panic history."
category: "Utilities"
tags:
  - system-monitoring
  - battery
  - hardware
  - diagnostics
  - menu-bar
repository: "https://github.com/Lapsely/fixstat"
website: "https://lapsely.github.io/fixstat/"
license: "MIT"
licenseUrl: "https://github.com/Lapsely/fixstat/blob/main/LICENSE"
download: "https://github.com/Lapsely/fixstat/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Lapsely/fixstat"
  - "https://github.com/Lapsely/fixstat/blob/main/LICENSE"
  - "https://github.com/Lapsely/fixstat/blob/main/INSTALL.md"
  - "https://github.com/Lapsely/fixstat/releases/tag/v1.7.1"
  - "https://lapsely.github.io/fixstat/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Lapsely/fixstat/releases/download/v1.7.1/FixStat.dmg
    credit: FixStat contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

FixStat puts battery, temperature, fan and system readings in the menu bar, and names each temperature sensor for the Mac model you are holding. Most monitors show raw keys such as `Tp09` or one generic list. FixStat looks up a per-model sensor map built from bench load tests and marks each name as verified or estimated.

Technician mode adds what you would otherwise dig out of `ioreg`: design and raw capacity, health to one decimal, cycle count, cell voltages with an imbalance warning, and what the charger delivers right now. Every sensor appears with its SMC or HID key, grouped by component.

- A hardware check covers keyboard, trackpad, display, speakers, camera, fans, ports, Wi-Fi, Bluetooth and the lid sensor.
- SSD health, a write and verify test and an optional surface scan, plus a memory test and stress test.
- Kernel panic and shutdown cause history, sleep and wake analysis, and a battery and charger originality check.
- A device card shows Activation Lock and MDM status, and reports export as PDF, CSV or JSON with serials masked.

Next to iStat Menus or Stats, FixStat is a repair bench tool rather than a desktop dashboard. It never writes to the SMC, has no fan control and needs no administrator rights, except for the optional surface scan.

One Universal build runs on macOS 10.13 or later on Intel and macOS 11 or later on Apple silicon. Version 1.7.1 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. The interface is in English and Turkish.
