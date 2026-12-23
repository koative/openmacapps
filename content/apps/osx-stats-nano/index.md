---
name: "OSX Stats Nano"
summary: "Shows CPU, memory, GPU and network speed in the menu bar in one of four compact layouts."
category: "Utilities"
tags:
  - system-monitor
  - menu-bar
  - monitoring
  - network
alternativeTo:
  - istat-menus
repository: "https://github.com/hefeicoder/osx_stats_nano"
website: "https://hefeicoder.github.io/osx_stats_nano/"
license: "MIT"
licenseUrl: "https://github.com/hefeicoder/osx_stats_nano/blob/main/LICENSE"
download: "https://github.com/hefeicoder/osx_stats_nano/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/hefeicoder/osx_stats_nano"
  - "https://github.com/hefeicoder/osx_stats_nano/blob/main/LICENSE"
  - "https://github.com/hefeicoder/osx_stats_nano/releases/tag/v1.0.15"
  - "https://hefeicoder.github.io/osx_stats_nano/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hefeicoder/osx_stats_nano/releases/download/v1.0.15/OSXStatsNano-1.0.15.dmg
    credit: OSX Stats Nano contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OSX Stats Nano keeps four readings in the menu bar: processor, memory, graphics and network speed. Its whole point is to stay small, both on the screen and in what it uses while measuring.

- Compact rings is the default layout, and Classic spells the numbers out in more space.
- Mini bars fits all four readings into 74 points.
- One icon shrinks to 24 points and moves the network speeds into the menu.
- Resting the pointer on CPU or Memory in the menu lists the five busiest processes at that moment.

There is no main window, no Dock icon and no history graph. iStat Menus also covers temperatures, fans, disks and weather with charts, while Nano stops at these four values. If you miss a sensor reading here, a larger monitor is the better choice.

The project publishes its own measurements next to two other free monitors. In that test, on an M1 Max with the menu closed, version 1.0.14 used about 0.1 percent of one core and 12 MB of memory. Each app ran with its default settings, so treat the comparison as a hint.

Version 1.0.15 is offered as a finished build for Apple silicon with macOS 13 or later. It is ad-hoc signed and not notarized, which means macOS blocks the first launch until you allow it in Privacy & Security. The Homebrew command in the documentation is a different route: it compiles the program from source on your Mac.
