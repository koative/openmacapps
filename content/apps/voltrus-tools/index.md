---
name: "Voltrus Tools"
summary: "Reads live values from industrial devices over Modbus, MQTT and OPC UA, and charts them while it polls."
category: "Developer tools"
tags:
  - engineering
  - network
  - serial
  - simulation
  - testing
  - cross-platform
repository: https://github.com/VoltrusID/voltrus-explorers
website: https://voltrus.id/voltrus-tools/
license: "GPL-3.0"
licenseUrl: https://github.com/VoltrusID/voltrus-explorers/blob/main/LICENSE
download: https://voltrus.id/voltrus-tools/
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/VoltrusID/voltrus-explorers
  - https://github.com/VoltrusID/voltrus-explorers/blob/main/LICENSE
  - https://voltrus.id/voltrus-tools/
  - https://github.com/VoltrusID/voltrus-explorers/blob/main/apps/voltrus-tools/README.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://dl-voltrus-tools.voltrus.id/releases/Voltrus-Tools-1.6.1-universal.dmg
    credit: Voltrus Tools contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Voltrus Tools talks to the controllers, meters and drives found in factories and plants. Connect to a device and its values update in a table, with the raw registers and the last minute of history beside them.

The free Community edition covers three protocols without a sign-in, and commercial use is allowed.

- Modbus works over the network or a serial adapter, with any register type and byte order.
- MQTT subscriptions can turn JSON fields into values you can follow.
- OPC UA servers can be browsed, subscribed to and written to.
- A watch list pins values from any connection and marks those that have stopped updating.
- Reports can be saved as CSV or as one HTML file.

A built-in demo starts simulated devices on your Mac, so you can look around without any hardware.

The other protocols, among them Siemens S7, BACnet, EtherNet/IP, DNP3 and CAN, belong to the paid Pro plan, as do the simulators outside the demo. Each new install begins with 14 days of Pro and then returns to Community. If you build the app from its source, everything is unlocked.

Writing a value to real equipment can start a motor or change a process, so test on a simulator first. A few of the newer protocols are marked beta and have never been tried on real machines.

Version 1.6.1 is a universal build for macOS 13 or later, signed and notarized. It is downloaded from the maker's site and not from GitHub. Windows and Linux versions exist.
