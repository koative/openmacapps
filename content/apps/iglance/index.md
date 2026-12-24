---
name: "iGlance"
summary: "Menu bar system monitor for CPU load and temperature, memory, network, fan speed and battery alerts."
category: "Utilities"
tags:
  - system-monitoring
  - menu-bar
  - monitoring
alternativeTo:
  - istat-menus
repository: "https://github.com/iglance/iGlance"
website: "https://iglance.github.io"
license: "GPL-3.0"
licenseUrl: "https://github.com/iglance/iGlance/blob/master/LICENSE"
maintenance: "unmaintained"
maintenanceNote: "No release since October 2020 and no push since August 2023 (checked November 2026)."
download: "https://github.com/iglance/iGlance/releases"
macos: "10.12"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/iglance/iGlance"
  - "https://github.com/iglance/iGlance/blob/master/LICENSE"
  - "https://github.com/iglance/iGlance/releases"
  - "https://iglance.github.io"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/iglance/iGlance/releases/download/v2.1.0/iGlance_v2.1.0.zip"
    credit: "iGlance contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When your Mac runs hot or slows down, you can watch live hardware numbers right from the menu bar. The app lets you pick which stats appear and switches automatically between light and dark mode, and unlike iStat Menus, iGlance is open source under the GPL-3.0 license.

The repository is no longer under active development. The latest release dates from October 2020. You can also install iGlance through Homebrew instead of downloading the release archive.

- CPU utilization graph and temperature reading
- Memory usage and fan speed monitoring
- Network traffic speed monitoring
- Low and high battery alerts at thresholds you set

iGlance requires macOS 10.12 or later. iGlance runs on Intel Macs only. The project warns that an App Store app called iStats X copies an old version of iGlance. iStats X's temperature and fan speed values are random because App Store apps cannot read those sensors without a separate helper. The build is notarized, so macOS opens it normally. It is an Intel build, which Apple silicon Macs run through Rosetta 2.
