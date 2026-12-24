---
name: "MenuBarUSB"
summary: "Shows connected USB devices in the menu bar, with a customizable list and a recorded activity log."
category: "Utilities"
tags:
  - menu-bar
  - usb
  - system-monitoring
  - inspection
repository: "https://github.com/rafaelSwi/MenuBarUSB"
website: "https://github.com/rafaelSwi/MenuBarUSB"
license: "MIT"
licenseUrl: "https://github.com/rafaelSwi/MenuBarUSB/blob/main/LICENSE"
download: "https://github.com/rafaelSwi/MenuBarUSB/releases"
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/rafaelSwi/MenuBarUSB"
  - "https://github.com/rafaelSwi/MenuBarUSB/blob/main/LICENSE"
  - "https://github.com/rafaelSwi/MenuBarUSB/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/rafaelSwi/MenuBarUSB/main/MenuBarUSB/Assets.xcassets/AppIcon.appiconset/1024.png"
    credit: "Rafael Neuwirth Swierczynski"
    license: "MIT; upstream app icon, trademarks retained"
---

Plug in a hub, drive, or accessory and check what is connected, right from the menu bar. You can customize the device list, and the app keeps a record of device activity so you can review past connections.

Updating to version 3.5 may erase previously saved USB device details, such as names and hierarchy, because the app switched to a new unique ID algorithm. On macOS 27 Golden Gate or later, the Ethernet settings tab shows a notice because wired Ethernet icons are built into the OS.

For troubleshooting other Macs, a separate MenuBarUSB Analysis Tool opens logs exported from clients or colleagues. The idea came from USB Connection Information, a paid app it shares no code or affiliation with. MenuBarUSB is under the MIT license.

Install MenuBarUSB via the developer's Homebrew tap or from the release zip. Apple cannot verify the build. Open System Settings, go to Privacy & Security, and click Open Anyway on first launch.
