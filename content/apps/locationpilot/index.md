---
name: "LocationPilot"
summary: "Sets the GPS location of a connected iPhone to a fixed point or a moving route while you test an app."
category: "Developer tools"
tags:
  - ios
  - iphone
  - simulation
  - maps
  - testing
  - xcode
repository: https://github.com/mark-yuken/LocationPilot
website: https://github.com/mark-yuken/LocationPilot
license: "MIT"
licenseUrl: https://github.com/mark-yuken/LocationPilot/blob/main/LICENSE
download: https://github.com/mark-yuken/LocationPilot/releases/latest
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/mark-yuken/LocationPilot
  - https://github.com/mark-yuken/LocationPilot/blob/main/LICENSE
  - https://github.com/mark-yuken/LocationPilot/releases/tag/v1.0.1
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/mark-yuken/LocationPilot/releases/download/v1.0.1/LocationPilot-macOS.zip
    credit: LocationPilot contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LocationPilot makes a connected iPhone report a different position, so you can test an app that depends on location without leaving your desk. Click a point on the map and the phone stays there, or draw a route and it moves along it.

- Speed is set as a running pace or in kilometers per hour, with presets from walking to driving.
- Routes can loop for several laps, and waypoints can be dragged or deleted.
- GPX files can be imported and exported, and a few example routes are included.
- Places are found through OpenStreetMap and Apple Maps.
- Coordinates from maps used in mainland China can be converted to real GPS positions.

The app drives devicectl, the tool that comes with Xcode. Xcode therefore has to be installed, although it does not need to be open. The iPhone needs iOS 17 or later with Developer Mode on, connected by cable or paired over Wi-Fi. Nothing is installed on the phone, and no jailbreak is involved.

Pressing Stop gives the phone its real position back. Movement is updated once a second, which is as fast as Apple's tool allows.

It is meant for development. Using it to fool a game, a check-in or a fitness challenge may break the rules of that service.

Version 1.0.1 is a universal build for macOS 14 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it under Privacy & Security in System Settings.
