---
name: "Hue Configurator"
summary: "Sets up Philips Hue lights, rooms, scenes, switches and motion sensors in bulk from a computer."
category: "Utilities"
tags:
  - smart-home
  - hardware
  - automation
  - backup
  - cross-platform
repository: "https://github.com/syky27/hue-configurator"
website: "https://github.com/syky27/hue-configurator"
license: "MIT"
licenseUrl: "https://github.com/syky27/hue-configurator/blob/feat/v1/LICENSE"
download: "https://github.com/syky27/hue-configurator/releases/latest"
freeDownload: true
macos: "10.15"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/syky27/hue-configurator"
  - "https://github.com/syky27/hue-configurator/blob/feat/v1/LICENSE"
  - "https://github.com/syky27/hue-configurator/releases/tag/v1.2.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/syky27/hue-configurator/releases/download/v1.2.1/hue-configurator-v1.2.1.dmg
    credit: Hue Configurator contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hue Configurator is for the part of a Philips Hue home that is slow on a phone: naming and sorting dozens of lights and programming the switches. Connect it to your bridge and everything appears in tables you can edit with a keyboard.

- Rename lights one after another, and move lights and sensors between rooms.
- Build scenes from a gallery, or copy the look of a scene from another room.
- See the program of every switch and button in one table, and paste it onto other switches.
- Set the sensitivity and actions of motion sensors by time of day.
- Find devices that are offline, low on battery or waiting for new firmware.

Nothing is written at first. The app only reads from the bridge until you click Allow changes, and it saves a snapshot of the bridge before the first edit. Your edits then collect in a list that you review and apply in one go. Each write can be undone, except removing a device, which always asks first. If the phone app has changed something in the meantime, the write is refused.

You can also compare two backups and restore selected parts. The app speaks to the bridge over your own network and does not use the Philips cloud. It is not a Signify product.

A demo home can be opened only when running from source. The Mac download is notarized, runs on Apple silicon and Intel, and declares macOS 10.15 as its minimum. Windows and Linux builds are available as well.
