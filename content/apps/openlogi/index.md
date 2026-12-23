---
name: OpenLogi
summary: "Remaps buttons and sets DPI, scrolling, lighting and webcam controls on Logitech devices, with no account."
category: Utilities
tags:
  - mouse
  - keyboard
  - logitech
  - scrolling
  - webcam
  - cross-platform
alternativeTo:
  - logitech-g-hub
  - logitech-options
repository: https://github.com/AprilNEA/OpenLogi
website: https://openlogi.org
license: Apache-2.0 OR MIT
licenseUrl: https://github.com/AprilNEA/OpenLogi/blob/master/LICENSE-APACHE
download: https://github.com/AprilNEA/OpenLogi/releases/latest
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "openlogi"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/AprilNEA/OpenLogi
  - https://github.com/AprilNEA/OpenLogi/blob/master/LICENSE-APACHE
  - https://github.com/AprilNEA/OpenLogi/blob/master/LICENSE-MIT
  - https://github.com/AprilNEA/OpenLogi/releases/tag/v0.9.0
  - https://github.com/AprilNEA/OpenLogi/blob/v0.9.0/CHANGELOG.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/AprilNEA/OpenLogi/releases/download/v0.9.0/OpenLogi-v0.9.0-macos-arm64.dmg
    credit: AprilNEA; icon by @kubai087
    license: © 2026 AprilNEA, all rights reserved; not covered by the MIT and Apache-2.0 code licenses
icon: ./assets/icon.png
---

OpenLogi talks to Logitech mice, keyboards, webcams and Litra lights directly, so their settings can be changed without Logitech's own software. Pick a device, click a button on its picture and choose what it should do.

- Buttons can send shortcuts, type text, run multi-step workflows or trigger gestures, with separate tap and hold actions.
- The Actions Ring puts eight actions in a circle around the pointer.
- DPI presets, pointer speed, report rate and the SmartShift wheel are set per device.
- Keyboards get Fn Lock, backlight controls and, on supported models, a color of your choice.
- Webcam zoom, focus, exposure and white balance are written to the camera, so every app sees the change.

Settings follow the app in front and are kept in one text file you can copy to another computer. Flow, added in version 0.9.0, moves the pointer between two computers that both run OpenLogi.

Logi Options+ covers the same office mice and keyboards. OpenLogi also recognizes a number of gaming models that belong to Logitech G HUB, such as the G502 LIGHTSPEED, but offers static colors rather than lighting effects. It shows only the controls each device reports, and the project warns that features and settings may still change.

It connects through Bolt, Unifying and Lightspeed receivers, Bluetooth or a cable. macOS asks for Accessibility and Input Monitoring. Version 0.9.0 needs macOS 13 or later, has separate Apple silicon and Intel downloads, and is notarized.
