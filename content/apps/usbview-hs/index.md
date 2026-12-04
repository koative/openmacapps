---
name: "USBview HS"
summary: "Shows the Mac's USB ports, hubs and devices as a tree with descriptors, speeds and power limits, and resets a device on request."
category: "Utilities"
tags:
  - usb
  - hardware
  - inspection
  - diagnostics
  - menu-bar
repository: "https://github.com/poise52/USBview-HS"
website: "https://github.com/poise52/USBview-HS"
license: "MIT"
licenseUrl: "https://github.com/poise52/USBview-HS/blob/main/LICENSE"
download: "https://github.com/poise52/USBview-HS/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/poise52/USBview-HS"
  - "https://github.com/poise52/USBview-HS/blob/main/LICENSE"
  - "https://github.com/poise52/USBview-HS/releases/tag/v1.2.2"
assets:
  - path: ./assets/icon.png
    source: https://github.com/poise52/USBview-HS/blob/main/app/AppIcon.icns
    credit: USBview HS contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

USBview HS reads the USB layout from the macOS I/O Registry and draws it as a tree of controllers, hubs, ports and devices. Empty ports appear too, and the USB 2 and USB 3 sides of one connector are grouped when the registry links them. Select an item to see its details:

- for a port, the current limits while awake and asleep, link error counters and USB-C transport data;
- for a device, vendor and product IDs, serial number, negotiated speed, interfaces and drivers, plus configuration descriptors on demand;
- for a network adapter or drive, the interface name, MAC address and link state, or the media, partitions and sizes.

Search matches names, manufacturers, `VID:PID` pairs, serial numbers and interface names. Command-R takes a fresh snapshot, and auto-refresh repeats it every two seconds. A Reconnect button asks macOS to reset a device after you confirm, then reports whether it came back on the same port.

A USB icon in the menu bar lists connected devices with their own reconnect buttons. The window is written in SwiftUI, and a Haskell tool inside the app does the reading; it also runs from Terminal for a text tree, a JSON dump or a live log of attach and detach events. The interface is in English, Simplified Chinese, Russian and Persian.

USBview HS needs macOS 15 or later on Apple silicon. Version 1.2.2 is ad-hoc signed and not notarized, so macOS blocks the first launch until you clear the quarantine flag.
