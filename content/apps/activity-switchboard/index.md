---
name: "Activity Switchboard"
summary: "Shows CPU, memory and temperature in the menu bar, lists what is running and sets the fan speed."
category: "Utilities"
tags:
  - system-monitor
  - system-monitoring
  - menu-bar
  - temperature
  - processes
  - battery
alternativeTo:
  - istat-menus
  - macs-fan-control
repository: "https://github.com/hugocomunica/activity-switchboard"
website: "https://github.com/hugocomunica/activity-switchboard"
license: "MIT"
licenseUrl: "https://github.com/hugocomunica/activity-switchboard/blob/main/LICENSE"
download: "https://github.com/hugocomunica/activity-switchboard/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: false
homebrew: "hugocomunica/tap/activity-switchboard"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/hugocomunica/activity-switchboard"
  - "https://github.com/hugocomunica/activity-switchboard/blob/main/LICENSE"
  - "https://github.com/hugocomunica/activity-switchboard/releases/tag/v1.5.0"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/hugocomunica/activity-switchboard/releases/download/v1.5.0/ActivitySwitchboard-1.5.0.dmg"
    credit: "Hugo Alfaro"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Bars for each processor core, memory in use and the chip temperature sit in the menu bar, and each figure turns yellow or red when it gets high. Click them for a panel with tabs.

- Monitor breaks down processor, memory, disk, graphics and network use, with the six busiest processes.
- Apps lists open apps, background programs, startup items and apps you have not touched for 30 minutes. You can close them from there, after a confirmation.
- Fan leaves the speed to macOS or gives you a slider within the limits the Mac reports.
- Battery shows charge, health and cycles on laptops.

Click the processor or memory ring to see the last hour. That history is kept in memory and never written to disk. You decide which figures appear, in what order, where the color limits are and how often it updates.

iStat Menus covers more sensors and has far more display options. Activity Switchboard keeps to one panel, and it combines the readings with the manual speed control you would otherwise get from Macs Fan Control, though without temperature-based curves.

Manual fan speed needs a helper that the app asks to install the first time. The author has tested fan control on three models: an M2 MacBook Pro, a 2010 to 2012 Mac Pro and a 2015 to 2017 MacBook Air. On M3 and later Macs it is experimental. Macs without a fan do not show that tab.

One download covers Apple silicon and Intel from macOS 12. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. The app collects nothing, and its only connection asks GitHub for the latest version number, at most once a day.
