---
name: "FreeDisplay"
summary: "Controls external monitor brightness, resolution, HiDPI modes and colour profiles from the menu bar."
category: "Utilities"
tags:
  - display
  - monitors
  - brightness
  - menu-bar
alternativeTo:
  - betterdisplay
repository: "https://github.com/hakanotal/FreeDisplay"
website: "https://github.com/hakanotal/FreeDisplay"
license: "MIT"
licenseUrl: "https://github.com/hakanotal/FreeDisplay/blob/main/LICENSE"
download: "https://github.com/hakanotal/FreeDisplay/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hakanotal/FreeDisplay"
  - "https://github.com/hakanotal/FreeDisplay/blob/main/LICENSE"
  - "https://github.com/hakanotal/FreeDisplay/releases/tag/v2.4"
  - "https://github.com/hakanotal/FreeDisplay/blob/main/CHANGELOG.md"
  - "https://github.com/huberdf/FreeDisplay"
  - "https://betterdisplay.pro/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hakanotal/FreeDisplay/releases/download/v2.4/FreeDisplay-2.4.zip
    credit: FreeDisplay contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

FreeDisplay gathers display settings into one menu bar panel. You change a monitor's brightness over DDC, switch its resolution and refresh rate, turn on HiDPI modes for sharper text, or pick a colour profile, without opening System Settings.

When a monitor does not answer DDC, brightness falls back to software dimming through the gamma table. The keyboard brightness keys can drive the display under the pointer, the built-in screen, all external screens or all at once, with the system overlay.

- Image adjustments for contrast, colour temperature and RGB channels, layered on the active profile.
- Presets that save and restore a whole display setup.
- Virtual displays, drag-to-arrange with edge snapping, and an option to black out the menu bar beside the notch.
- A night mode that warms every display, always or on a schedule.
- Auto brightness that follows the built-in display.

Enabling HiDPI writes display override files and asks for your password once per monitor. Screen streaming, EDID overrides and extra XDR brightness, all found in BetterDisplay, are left out.

This repository is a fork of huberdf's FreeDisplay that publishes the releases, adds macOS 27 and crash fixes, and offers the interface in English and Turkish. Version 2.4 needs macOS 14 or later and is a universal build. It is not notarized, so the first launch has to be allowed in Privacy & Security.
