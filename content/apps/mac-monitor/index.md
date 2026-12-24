---
name: "Mac Monitor"
summary: "Small menu-bar monitor for memory, CPU, network and disk. Built with SwiftUI and AppKit, with no third-party dependencies."
category: "Utilities"
tags:
  - system-monitoring
  - menu-bar
  - monitoring
  - cpu
alternativeTo:
  - istat-menus
repository: "https://github.com/Ahmadjondev/MacMonitor"
website: "https://macmonitor-app.pages.dev"
license: "MIT"
licenseUrl: "https://github.com/Ahmadjondev/MacMonitor/blob/main/LICENSE"
download: "https://github.com/Ahmadjondev/MacMonitor/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Ahmadjondev/MacMonitor"
  - "https://github.com/Ahmadjondev/MacMonitor/blob/main/LICENSE"
  - "https://github.com/Ahmadjondev/MacMonitor/releases"
  - "https://macmonitor-app.pages.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Ahmadjondev/MacMonitor/main/Resources/AppIcon.icns"
    credit: "Mac Monitor contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When your Mac slows down, Mac Monitor shows live network speed, RAM usage, or CPU usage in a fixed-width menu bar item. Click it for a popover dashboard, or open the full window for more detail.

- Updates every 1, 2, or 3 seconds with memory pressure, swap, per-core CPU, local IPv4, disk throughput, and top apps.
- Adds load average, processes, packets, disk IOPS, battery health, GPU load, and 24-hour history in the full window.
- Runs macOS `purge` on demand, or opts into auto-cleaning during critical memory pressure up to once a minute.
- Switches live between English, Russian, and Uzbek, with optional critical-pressure notifications capped at once every five minutes.
- Uses about 1% CPU and 50 MB of memory, running heavier queries only while their window is open.

It runs on Apple silicon and Intel Macs with macOS 13 Ventura or later. Network totals use 32-bit counters that wrap after 4 GiB per interface. The release is ad-hoc signed and not notarized, so macOS blocks the first launch. On macOS 15 or later, approve it under System Settings, Privacy & Security; on macOS 13 or 14, right-click the app and choose Open.

Silent auto-clean requires an optional sudoers rule for `/usr/sbin/purge`; otherwise manual cleaning prompts for a password. Mac Monitor makes no network requests. Mac Monitor sends no telemetry, and history stays local. Unlike iStat Menus, it runs no update checks and focuses on memory pressure.
