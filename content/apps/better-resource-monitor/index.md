---
name: "Better Resource Monitor"
summary: "A small menu bar monitor for CPU, memory, storage, GPU and network use, with optional warning colours."
category: "Utilities"
tags:
  - menu-bar
  - system-monitoring
  - monitoring
  - system-monitor
alternativeTo:
  - istat-menus
repository: https://github.com/alexx855/better-resource-monitor
website: https://better-resource-monitor.alexpedersen.dev/
license: "MIT"
licenseUrl: https://github.com/alexx855/better-resource-monitor/blob/main/LICENSE
download: https://github.com/alexx855/better-resource-monitor/releases
macos: "13"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/alexx855/better-resource-monitor
  - https://github.com/alexx855/better-resource-monitor/blob/main/LICENSE
  - https://github.com/alexx855/better-resource-monitor/releases
  - https://apps.apple.com/app/better-resource-monitor/id6758237306
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/alexx855/better-resource-monitor/main/src-tauri/icons/icon.png
    credit: "Alex Pedersen"
    license: "MIT repository asset; name and icon retained by Alex Pedersen"
---

Glance at the menu bar to track CPU, memory, GPU, free disk space, and network speed during the day.

- Tracks CPU, memory, storage, GPU, and network throughput inside a sandboxed Rust and Tauri app.
- Turns the tray icon orange at 81% visible CPU, memory, or GPU load, or below 10 GB free disk space.
- Lets you pick the startup disk or any connected drive for the storage warning.
- Runs without an administrator password or root helper, using public GPU APIs.
- Omits fan speeds, temperatures, battery metrics, and sensor history to stay small.

Better Resource Monitor runs on Intel and Apple Silicon Macs with macOS 13 or newer. Warning thresholds are fixed and cannot be customized, though you can disable the orange highlight from the tray menu. Hidden metrics and network speed never trigger warnings. Unlike iStat Menus, it runs without a root helper or analytics, and it leaves out hardware controls and deep sensor history.

The GitHub DMG and Homebrew cask do not update automatically, while the Mac App Store version includes automatic updates. The GitHub and Mac App Store distributions include the same monitoring features. The developer says the app makes zero network requests and sends no analytics or telemetry.
