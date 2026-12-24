---
name: "NetworkMonitor"
summary: "Menu bar network speed, per-app data usage and an open-source firewall that blocks app connections and trackers."
category: "Privacy & security"
tags:
  - firewall
  - network
  - privacy
  - menu-bar
repository: "https://github.com/kevinabouhanna/NetworkMonitor"
website: "https://kevinabouhanna.github.io/NetworkMonitor/"
license: "Apache-2.0"
licenseUrl: "https://github.com/kevinabouhanna/NetworkMonitor/blob/main/LICENSE"
download: "https://github.com/kevinabouhanna/NetworkMonitor/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kevinabouhanna/NetworkMonitor"
  - "https://github.com/kevinabouhanna/NetworkMonitor/blob/main/LICENSE"
  - "https://github.com/kevinabouhanna/NetworkMonitor/releases/latest"
  - "https://kevinabouhanna.github.io/NetworkMonitor/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kevinabouhanna/NetworkMonitor/main/Resources/AppIcon.icns"
    credit: "Kevin Abouhanna"
    license: "MIT; upstream app icon, trademarks retained"
---

Click the menu bar speed readout to rank which apps used your internet data today, this week, or this month. Local traffic like AirPlay and Time Machine is excluded. In Connections, you see the companies, countries, and servers each app contacts without online lookups, and you can block any of them. One switch blocks ads, trackers, and malware across apps including Chrome, and Hotspot mode pauses app updates on mobile connections.

Do not uninstall by dragging the app to the Trash. Use the Uninstall option in its menu or Settings instead, because Hotspot mode changes update settings that stay off otherwise. NetworkMonitor needs macOS 13 or later on Apple silicon or Intel. Updating from 1.13 or earlier prompts for Location once more due to the switch to a Developer ID signature. The build is notarized, so macOS opens it normally.

Each major feature has an off switch in Settings that stops background work while preserving saved data. A Data Today widget shows hourly use, top apps, and the last seven days. You can also run the built-in macOS speed test from the menu bar.

There is no account and no telemetry. NetworkMonitor fetches country and network data monthly, ad and malware lists weekly while enabled, and update checks daily, all from GitHub. You can turn off every one of these requests.
