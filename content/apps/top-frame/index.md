---
name: "Top Frame"
summary: "Puts system and network readings, a keep-awake switch and a charge limit in the menu bar, and hides other icons."
category: "Utilities"
tags:
  - menu-bar
  - system-monitor
  - keep-awake
  - network
  - battery
alternativeTo:
  - istat-menus
  - amphetamine
  - bartender
repository: "https://github.com/top-frame/top-frame"
website: "https://top-frame.github.io/top-frame/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/top-frame/top-frame/blob/main/LICENSE"
download: "https://github.com/top-frame/top-frame/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/top-frame/top-frame"
  - "https://github.com/top-frame/top-frame/blob/main/LICENSE"
  - "https://github.com/top-frame/top-frame/releases/tag/v2.9.1"
  - "https://top-frame.github.io/top-frame/"
  - "https://github.com/top-frame/top-frame/blob/main/docs/COMPARISON.md"
  - "https://github.com/top-frame/top-frame/blob/main/docs/SECURITY_ARCHITECTURE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/top-frame/top-frame/releases/download/v2.9.1/Top-Frame-2.9.1-macOS.dmg
    credit: Top Frame contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Top Frame shows the readings you choose in the menu bar, starting with processor, memory and ping. Click one for a dashboard with temperatures, disks, battery wear, the busiest processes and network use per app. Everything beyond the basic readings is off until you turn it on.

- Keep the Mac awake for a set time, while an app runs, during a download, or with the lid closed.
- Ping up to four hosts and log every outage.
- Stop charging at 80 to 95 percent, on macOS 26.4 or later.
- Sort other apps' menu bar icons into visible, hidden and always hidden.
- Shut the Mac down at a set time or when the lid closes.

It covers the main tasks of iStat Menus, Amphetamine and Bartender in one small app, but with less depth in each. Hiding icons is experimental. It needs macOS 27 and a private Apple interface that an update can break.

Closed-lid mode, Low Power Mode and scheduled shutdown install a helper that runs as administrator and accepts a fixed list of commands. You can remove it in Settings. The app contacts its ping hosts, DNS servers, an Apple page that detects Wi-Fi sign-in screens, and GitHub for updates. Most of these can be switched off.

Version 2.9.1 is the stable release, and version 5 is in beta. The universal app needs macOS 12 or later, though the Intel half has not been tried on a real Mac. Because it is ad-hoc signed and not notarized, macOS may call a downloaded copy damaged.
