---
name: "Online Indicator"
summary: "Menu bar icon that checks whether the internet actually responds, in place of the Wi-Fi icon."
category: "Utilities"
tags:
  - menu-bar
  - network
  - wi-fi
repository: "https://github.com/bornexplorer/OnlineIndicator"
website: "https://bornexplorer.in/online-indicator"
license: "MIT"
licenseUrl: "https://github.com/bornexplorer/OnlineIndicator/blob/main/LICENSE"
download: "https://github.com/bornexplorer/OnlineIndicator/releases/latest"
macos: "14.6"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bornexplorer/OnlineIndicator"
  - "https://github.com/bornexplorer/OnlineIndicator/blob/main/LICENSE"
  - "https://github.com/bornexplorer/OnlineIndicator/releases"
  - "https://bornexplorer.in/online-indicator"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/bornexplorer/OnlineIndicator/releases/download/1.4/OnlineIndicator_v1.4_60860ed.dmg"
    credit: "bornexplorer"
    license: "MIT; upstream app icon, trademarks retained"
---

When macOS shows a full Wi-Fi symbol but pages refuse to load, this menu bar indicator checks real connectivity instead. It polls at preset or custom intervals, sending an HTTP request to captive.apple.com by default or to any URL you choose.

You can pick from built-in icon sets or any SF Symbol, set colors and labels for each state, and save your own set. Left and right clicks can trigger separate actions, or you can turn custom actions off and stick to the dropdown. From the menu you can toggle Wi-Fi, view and copy live IPv4 and IPv6 addresses, or hide them. Custom shortcuts toggle Wi-Fi and open Wi-Fi or network settings.

Displaying the connected Wi-Fi name in the menu is off by default because macOS requires Location Services permission to read the SSID. If you turn it on, your location stays on the Mac and is not stored or shared. The app requires macOS 14.6 or later on Apple silicon or Intel. Because the DMG is not notarized, Gatekeeper blocks the first launch until you approve it in Privacy & Security or clear its quarantine flag.

The developer says no analytics, crash reports, usage tracking, or personal data are collected. Preferences stay local, and the only outbound request is the connectivity probe.
