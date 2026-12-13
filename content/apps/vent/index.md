---
name: "Vent"
summary: "Fan control from the menu bar: pick a target temperature or exact RPM, save profiles and see when the fans may be loud."
category: "Utilities"
tags:
  - fan-control
  - temperature
  - menu-bar
  - hardware
alternativeTo:
  - macs-fan-control
repository: "https://github.com/Fallet666/vent"
website: "https://github.com/Fallet666/vent"
license: "MIT"
licenseUrl: "https://github.com/Fallet666/vent/blob/main/LICENSE"
download: "https://github.com/Fallet666/vent/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-14"
verified: "2026-12-14"
sources:
  - "https://github.com/Fallet666/vent"
  - "https://github.com/Fallet666/vent/blob/main/LICENSE"
  - "https://github.com/Fallet666/vent/releases/tag/v1.3.10"
  - "https://github.com/koative/openmacapps/issues/123"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Fallet666/vent/releases/download/v1.3.10/Vent-1.3.10.dmg
    credit: Vent contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Vent controls a Mac's fans from a menu bar item. Auto hands cooling to macOS, Auto Temp adjusts fan speed toward a temperature you choose, and Manual RPM sets an exact speed for all fans or for each one. Quiet, Normal, Gaming and Lap are built-in profiles, and you can save your own target with the plus button and switch back to it in one click; Macs Fan Control keeps custom presets for its paid Pro version. When the fastest fan passes 70 percent of its maximum, Vent shows an orange warning, and it can also send a notification. It estimates the noise from fan speed and never uses the microphone, which helps people who are deaf or hard of hearing, or who wear headphones. The menu bar can show fan speed, a chosen sensor's temperature, the target or the active profile.

It requires macOS 13 or later and a Mac with controllable fans; Apple silicon MacBook Air models have none, and sensor support varies by model. Release 1.3.10 is a universal build that is ad-hoc signed and not notarized, so approve it once in System Settings under Privacy & Security. Fan control needs a helper that runs as root, which you install from the setup screen with an administrator password. The helper takes commands from any app on the Mac through a shared socket in /tmp. Quitting Vent returns the fans to Auto, and update checks against GitHub are on by default and can be turned off in Settings.
