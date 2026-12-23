---
name: "ADB BLE"
summary: "Links an Android phone to the Mac over Bluetooth for clipboard, notifications, calls, files and screen control."
category: "Utilities"
tags:
  - android
  - bluetooth
  - screen-mirroring
  - clipboard
  - notifications
  - menu-bar
alternativeTo:
  - android-file-transfer
repository: https://github.com/ShubhamJ010/adb-ble
website: https://github.com/ShubhamJ010/adb-ble
license: "MIT"
licenseUrl: https://github.com/ShubhamJ010/adb-ble/blob/main/LICENSE
download: https://github.com/ShubhamJ010/adb-ble/releases/latest
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: shubhamj010/tap/adb-ble
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/ShubhamJ010/adb-ble
  - https://github.com/ShubhamJ010/adb-ble/blob/main/LICENSE
  - https://github.com/ShubhamJ010/adb-ble/releases/tag/v0.0.67
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/ShubhamJ010/adb-ble/releases/download/v0.0.67/AdbBle.dmg
    credit: ADB BLE contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ADB BLE pairs one Android phone with one Mac and keeps the link in the menu bar. Text you copy on one device can be pasted on the other, and notifications from the phone apps you pick appear on the Mac, where you can answer them.

- The phone's storage opens as a drive in Finder, and files can be sent the other way from the Share menu.
- A mirror of the phone's screen takes clicks, scrolling and typing, with sound. It can also open a single phone app in its own view.
- Calls and music show up with buttons to control them.
- Pressing Space on an APK file shows its version and permissions, and a double-click installs it on the phone.

Android File Transfer copied files over a cable. ADB BLE uses Bluetooth for small things and Wi-Fi for files, images and mirroring, so both devices need to be on the same network for those.

Setup takes some patience. The Mac needs Google's adb tool, which is not included, and the phone needs Android 8 or later with developer options switched on. The Mac app then installs a companion app on the phone. Wireless debugging and copying in the background depend on another Android app, Shizuku.

There is no account or cloud service. Version 0.0.67 is for Apple silicon and macOS 14 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
