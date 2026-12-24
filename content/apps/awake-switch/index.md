---
name: "Awake"
summary: "Menu bar switch that keeps your Mac from sleeping, inspired by Caffeine, with AppleScript control."
category: "Utilities"
tags:
  - menu-bar
  - sleep
  - power
alternativeTo:
  - amphetamine
repository: "https://github.com/xiaozi/awake-app"
website: "https://github.com/xiaozi/awake-app"
license: "MIT"
licenseUrl: "https://github.com/xiaozi/awake-app/blob/master/LICENSE"
download: "https://github.com/xiaozi/awake-app/releases/latest"
macos: "10.10"
arch: both
notarized: false
freeDownload: true
maintenance: unmaintained
maintenanceNote: "No commit since November 2021 and no release since May 2015 (checked 2026-11-06)."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/xiaozi/awake-app"
  - "https://github.com/xiaozi/awake-app/blob/master/LICENSE"
  - "https://github.com/xiaozi/awake-app/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/xiaozi/awake-app/releases/download/1.5.2/Awake.app.zip"
    credit: "xiaozi (Awake author)"
    license: "MIT; app icon, trademarks retained"
---

Left-click the menu bar icon in Awake to keep your Mac from going to sleep, and click again to turn sleep back on. Right-click the icon to open the app menu. Inspired by Caffeine, Awake also supports AppleScript, so your scripts can turn it on for a set duration or turn it off.

The latest published release dates from May 2015, and the app is neither signed nor notarized, so you have to allow the first launch in System Settings. It ships as an Intel build with a minimum requirement of macOS 10.10, meaning Apple silicon Macs run it through Rosetta 2. In addition, the option to run at login works only if you place Awake in the Applications folder.

Unlike Amphetamine, Awake is open source under the MIT license. The repository is not archived and recorded a push in August 2026, though the downloadable zip still comes from that 2015 release.
