---
name: "Glowbar"
summary: "Sets the color and effects of the LED light bar on GIGABYTE AORUS FO-series monitors."
category: "Utilities"
tags:
  - monitors
  - hardware
  - customization
  - menu-bar
  - usb
  - home-assistant
repository: "https://github.com/Kombuchelada/glowbar"
website: "https://kombuchelada.github.io/glowbar/"
license: "MIT"
licenseUrl: "https://github.com/Kombuchelada/glowbar/blob/main/LICENSE"
download: "https://github.com/Kombuchelada/glowbar/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
homebrew: kombuchelada/tap/glowbar
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Kombuchelada/glowbar"
  - "https://github.com/Kombuchelada/glowbar/blob/main/LICENSE"
  - "https://github.com/Kombuchelada/glowbar/releases/tag/v1.3.0"
  - "https://kombuchelada.github.io/glowbar/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Kombuchelada/glowbar/releases/download/v1.3.0/Glowbar-1.3.0.zip
    credit: Glowbar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glowbar changes the lights on the back of an AORUS monitor from the Mac's menu bar. Open the panel, choose one of the 16 effects built into the monitor, and set the color, speed and brightness. The monitor follows as you move the controls. One of the effects is Off.

GIGABYTE's own software for this runs only on Windows. Glowbar covers the lighting and leaves out everything else that GIGABYTE Control Center does.

The monitor forgets its settings when it loses power, so Glowbar sends them again each time it reconnects. A `glowbar` command does the same jobs in scripts and Shortcuts. If you use Home Assistant, the light bar can appear there as a lamp over MQTT. That is the only feature that uses the network, and it is off at first.

Check your model before you install:

- The FO32U2P is the one it has been tested on.
- The FO32U2 and FO27Q3 share a manual with it and should work, but nobody has confirmed it.
- Monitors with older lighting firmware are not supported. Glowbar recognizes them and sends nothing.

A video cable is not enough. The light bar is a USB device inside the monitor, so the USB cable from the monitor must also be plugged into the Mac.

Glowbar needs macOS 14 or later and runs on Apple silicon and Intel. It is notarized and comes as an installer or a zip. The installer also links the `glowbar` command into `/usr/local/bin`. A Linux version exists too.
