---
name: "LidKeeper"
summary: "Keeps a MacBook running with the lid closed and puts it to sleep when the chip gets too hot."
category: "Utilities"
tags:
  - "menu-bar"
  - "keep-awake"
  - "sleep"
  - "power"
  - "temperature"
alternativeTo:
  - "amphetamine"
repository: "https://github.com/hufuman/LidKeeper"
website: "https://dotapps.dev/en/lidkeeper/"
license: "MIT"
licenseUrl: "https://github.com/hufuman/LidKeeper/blob/main/LICENSE"
download: "https://github.com/hufuman/LidKeeper/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "hufuman/tap/lidkeeper"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/hufuman/LidKeeper"
  - "https://dotapps.dev/en/lidkeeper/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hufuman/LidKeeper/releases/download/v1.0.1/LidKeeper-1.0.1.zip
    credit: hufuman
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Turn on Stay Awake in the menu bar, close the lid, and LidKeeper keeps the MacBook working. Downloads, builds, SSH sessions and coding agents carry on, with no external display or power adapter attached. Only the built-in screen goes dark.

Heat is the obvious danger, above all in a bag. LidKeeper reads the hottest sensor on the chip every five seconds and sends the Mac to sleep once it passes a limit. That limit is 85 °C to begin with and can be set anywhere from 60 to 95 °C, or switched off. The current temperature is visible in the menu bar.

The menu also locks the screen or puts the Mac to sleep at once. After such a sleep, Stay Awake resumes when the Mac wakes. Quitting the app brings back normal sleep.

Amphetamine has triggers, timed sessions and many more settings. LidKeeper has a single switch and the temperature limit, and nothing to schedule.

It works by changing a system power setting, `pmset disablesleep`. The first time, you enter an administrator password and LidKeeper adds a rule to `/etc/sudoers.d` that allows only that one command, on or off, without a password. Uninstalling from the menu removes the rule. If the app ever crashes while Stay Awake is on, sleep stays disabled until you reopen it or run `sudo pmset -a disablesleep 0`.

Version 1.0.1 is notarized and needs an Apple silicon Mac with macOS 13 or later. The interface is in English, Chinese and Japanese.
