---
name: "MacState"
summary: "Menu bar monitor that shows CPU, temperature, memory, fan, network and GPU readings in one status item."
category: "Utilities"
tags:
  - system-monitoring
  - menu-bar
  - monitoring
alternativeTo:
  - istat-menus
repository: "https://github.com/snail007/macstate"
website: "https://github.com/snail007/macstate"
license: "MIT"
licenseUrl: "https://github.com/snail007/macstate/blob/main/LICENSE"
download: "https://github.com/snail007/macstate/releases/latest"
macos: "13"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/snail007/macstate"
  - "https://github.com/snail007/macstate/blob/main/LICENSE"
  - "https://github.com/snail007/macstate/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/snail007/macstate/main/MacState/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "MacState contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Watch CPU, memory, temperature, fan speed, network traffic, GPU load, and charging wattage in a single menu bar slot instead of cluttering the top of your screen. Click the CPU, memory, or network readout to pop open a ranked list of the ten heaviest processes for that metric, with sorting and full command lines. On Macs without a battery, the charging module hides on its own.

- Reads CPU temperature and fan speeds through SMC without requiring root privileges.
- Checks process IP locations against an offline ip2region database, so lookups need no network connection.
- Tracks multiple GPUs and fans, showing peak GPU load in the bar and per-device details in a tooltip.
- Adds an optional Finder right-click extension to open Terminal at a folder or copy selected paths.
- Switches between Chinese (the default) and English across the settings window and popovers.

The settings icon lets you toggle individual modules, pick a 3, 5, or 10 second refresh interval, and turn on launch at login. MacState needs macOS 13 or later and runs on Intel and Apple silicon Macs. If you build from source, you also need Xcode Command Line Tools. As an alternative to iStat Menus, it is open source under the MIT license.
