---
name: "ClamDown"
summary: "Keeps a MacBook awake with the lid closed, drives its fans and switches off before the battery or heat runs too far."
category: "Utilities"
tags:
  - keep-awake
  - sleep
  - battery
  - temperature
  - coding-agents
  - menu-bar
alternativeTo: ["amphetamine"]
repository: "https://github.com/delef/ClamDown"
website: "https://clamdown.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/delef/ClamDown/blob/main/LICENSE"
download: "https://github.com/delef/ClamDown/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/delef/ClamDown"
  - "https://github.com/delef/ClamDown/blob/main/LICENSE"
  - "https://github.com/delef/ClamDown/releases/tag/v0.2.1"
  - "https://clamdown.app"
  - "https://apps.apple.com/us/app/amphetamine/id937984704"
assets:
  - path: ./assets/icon.png
    source: https://github.com/delef/ClamDown/releases/download/v0.2.1/ClamDown.dmg
    credit: ClamDown contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ClamDown lets you close a MacBook's lid while a long task keeps running. Turn it on from the menu bar, or for a set time with Turn On For, then shut the lid. Coding agents, terminals, SSH sessions and downloads carry on, with no external display or power adapter attached.

A closed MacBook normally keeps its fans near idle even when the chip is hot. ClamDown drives them by temperature while the lid is down, reading the chip, battery, SSD and Wi-Fi sensors, so short bursts of load do not spin them up. Fan control needs an Apple silicon Mac.

- The screen locks the moment the lid closes, unless you turn that off.
- It switches itself off and lets the Mac sleep at a battery or heat limit, or when a timer ends.
- A root helper changes the sleep and fan settings. A watchdog in the helper restores sleep, Low Power Mode and the fans if the app quits or stops responding.

Amphetamine also keeps a Mac awake for a set time or while chosen triggers apply. ClamDown adds the fan curve and the battery and heat cut-offs for a Mac working inside a bag.

The setup assistant asks once to enable the helper under Login Items and Extensions. Version 0.2.1 is a notarized universal app for macOS 13 or later. It checks GitHub for updates once a day and asks before installing one.
