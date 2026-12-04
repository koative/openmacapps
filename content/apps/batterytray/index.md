---
name: "BatteryTray"
summary: "Shows the battery of wireless mice, keyboards, headsets, controllers and AirPods in the menu bar, with low-battery reminders."
category: "Utilities"
tags:
  - menu-bar
  - battery
  - bluetooth
  - widgets
  - cross-platform
repository: "https://github.com/qu1ncky/BatteryTray"
website: "https://qu1ncky.github.io/BatteryTray/"
license: "MIT"
licenseUrl: "https://github.com/qu1ncky/BatteryTray/blob/main/LICENSE"
download: "https://github.com/qu1ncky/BatteryTray/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/qu1ncky/BatteryTray"
  - "https://github.com/qu1ncky/BatteryTray/blob/main/LICENSE"
  - "https://github.com/qu1ncky/BatteryTray/releases/tag/v2.4.8"
  - "https://github.com/qu1ncky/BatteryTray/blob/main/docs/en/devices.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qu1ncky/BatteryTray/releases/download/v2.4.8/BatteryTray-macOS.zip
    credit: BatteryTray contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

BatteryTray puts the charge of your wireless gaming gear in the Mac menu bar. It reads mice, keyboards and headsets from Razer, Logitech, SteelSeries, HyperX, Corsair, ASUS ROG and other brands through their 2.4 GHz receivers. It also reads Xbox and DualSense controllers, AirPods and any Bluetooth device whose level macOS already knows. You do not need each maker's own software running.

A level turns a warning colour when a device runs low, and a reminder appears before it dies. Do Not Disturb does not hide that reminder. You can snooze it, mute it until the device has been charged, or let it close by itself.

Desktop widgets on macOS 14 and later show rings, a list, or only the device to charge next. An overlay shortcut, Control-Option-V, flashes every level on screen for five seconds, including over full-screen games.

BatteryTray only reads battery levels and changes nothing on the devices. It needs Bluetooth access, plus Input Monitoring when a keyboard is connected, because macOS asks that of any app opening a keyboard. It has no account and no ads. The update check runs every six hours and sends the app version, system version, processor type and a random install number. The server code for that check is in the same repository.

The Mac app needs macOS 13 or later and runs on Apple silicon and Intel. It is not notarized, so the first launch needs Open Anyway in Privacy and Security settings.
