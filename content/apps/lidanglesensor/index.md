---
name: "LidAngleSensor"
summary: "Reads the MacBook's built-in lid angle sensor, shows the hinge angle live and can play a creaking door sound."
category: "Utilities"
tags:
  - sensors
  - audio
  - macbook
repository: https://github.com/samhenrigold/LidAngleSensor
website: https://github.com/samhenrigold/LidAngleSensor
license: "Apache-2.0"
licenseUrl: https://github.com/samhenrigold/LidAngleSensor/blob/main/LICENSE
download: https://github.com/samhenrigold/LidAngleSensor/releases
arch: both
notarized: true
homebrew: "lidanglesensor"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources:
  - https://github.com/samhenrigold/LidAngleSensor
  - https://github.com/samhenrigold/LidAngleSensor/blob/main/LICENSE
  - https://github.com/samhenrigold/LidAngleSensor/releases
---

Tilt your MacBook screen back and forth to watch the hinge angle update live from the built-in lid angle sensor. Turn on audio only if you want a wooden door creak to play as you move the lid very slowly.

- Clicking Start Audio enables the creaking door effect, taken from LEGO Batman 3: Beyond Gotham; leaving it off keeps the app silent.
- Apple introduced the sensor in the 2019 16-inch MacBook Pro, and users report it works on iMac models too.
- The M1 wedge-shaped MacBook Air and M1 or M2 MacBook Pro models with a Touch Bar are listed as known problem models.
- People also report it does not work on M1 and M2 devices, and the author notes the app looks for a hard-coded sensor.
- Install it through `brew install lidanglesensor` or grab the zip from GitHub Releases; building from source requires Xcode, tested on Xcode 26.

The author has only tested the app on an M4 MacBook Pro. Releases ship as a universal build for Apple silicon and Intel Macs under the Apache-2.0 license. The download is signed and notarized by Apple.
