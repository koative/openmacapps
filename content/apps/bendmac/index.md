---
name: "BendMac"
summary: "Bends and blurs your MacBook desktop as you close the lid, using the built-in lid-angle sensor."
category: "Utilities"
tags:
  - menu-bar
  - display
  - desktop
repository: "https://github.com/IuCC123/BendMac"
website: "https://bendmac.app"
license: "MIT"
licenseUrl: "https://github.com/IuCC123/BendMac/blob/main/LICENSE"
download: "https://github.com/IuCC123/BendMac/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/IuCC123/BendMac"
  - "https://github.com/IuCC123/BendMac/blob/main/LICENSE"
  - "https://github.com/IuCC123/BendMac/releases/tag/v0.4.12"
  - "https://bendmac.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/IuCC123/BendMac/main/BendMac/AppIcon.icns"
    credit: "BendMac contributors"
    license: "MIT; upstream app icon (converted from AppIcon.icns), trademarks retained"
---

Close your MacBook lid slightly and your wallpaper and open windows bend and blur with it. Adjust style, blur, perspective, and shadow in Appearance, and preview the fold before granting Screen Recording permission. Press Escape to pause at any time. Turn on Open at login to start automatically; if active when you quit, it restores the same setting on relaunch.

Automatic lid tracking does not work on the 2020 M1 MacBook Air or the 13-inch M1 and M2 MacBook Pro. On those laptops, turn off Follow physical lid and set Desktop angle by hand. BendMac needs macOS 14 or later and a MacBook with a lid-angle sensor, running on Apple silicon and Intel. Because the sensor's HID report is undocumented, compatibility varies. Only the built-in display bends, and protected video cannot appear in the fold.

BendMac is not notarized, so approve it in Privacy & Security on first launch. Releases lack a stable signing identity, so macOS prompts for Screen Recording permission again after each update.

Capture runs only while the desktop bends and stops once the effect clears. Frames stay in memory, nothing is written to disk or uploaded, and audio is not captured. Update checks contact GitHub.
