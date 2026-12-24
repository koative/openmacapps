---
name: "MacMonitor"
summary: "Small menu bar monitor for CPU thermal state, memory, disk and battery, using ProcessInfo instead of sensors."
category: "Utilities"
tags:
  - menu-bar
  - system-monitor
  - battery
  - cpu
alternativeTo:
  - istat-menus
repository: "https://github.com/bulldozestore/macmonitor"
website: "https://github.com/bulldozestore/macmonitor"
license: "MIT"
licenseUrl: "https://github.com/bulldozestore/macmonitor/blob/main/LICENSE"
download: "https://github.com/bulldozestore/macmonitor/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bulldozestore/macmonitor"
  - "https://github.com/bulldozestore/macmonitor/blob/main/LICENSE"
  - "https://github.com/bulldozestore/macmonitor/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/bulldozestore/macmonitor/main/MacMonitor_Thermal/AppIcon.icns"
    credit: "bulldozestore"
    license: "MIT; upstream app icon, trademarks retained"
---

When your Mac slows down under load, you can glance at the menu bar to see whether macOS is throttling the CPU. MacMonitor reads `ProcessInfo.thermalState` rather than temperature sensors, so it reports Normal, Warm, Hot, or Critical instead of degrees.

Because it avoids SMC access and helper subprocesses, it skips sensor calls that macOS Ventura blocks for unsigned apps. Unlike iStat Menus, MacMonitor is MIT-licensed open source software.

- Memory usage as a percentage combining active, wired, and compressed RAM.
- Disk usage percentage read from `/System/Volumes/Data` every five minutes.
- Battery time remaining or time to charge with a dynamic icon.
- Individual show or hide toggles for each metric and a language picker.

The app requires macOS 13 Ventura or later on Intel or Apple silicon Macs. It refreshes every three seconds except for disk, and uses around 4 MB of RAM at idle. The download is unsigned because the author has no Apple Developer account, so Gatekeeper stops the first launch until you right-click and choose Open. Building from source requires Xcode Command Line Tools.
