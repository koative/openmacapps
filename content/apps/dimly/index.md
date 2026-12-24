---
name: 'Dimly'
summary: "Adjusts brightness, contrast, color profiles and inputs per display on external monitors from the menu bar."
category: 'Utilities'
tags:
  - brightness
  - monitors
  - display
  - menu-bar
  - night-shift
alternativeTo:
  - betterdisplay
repository: https://github.com/Punshnut/macos-dimly
website: https://feuerbacher.me/projects/dimly
license: AGPL-3.0
licenseUrl: https://github.com/Punshnut/macos-dimly/blob/dev/LICENSE
download: https://github.com/Punshnut/macos-dimly/releases
arch: both
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Punshnut/macos-dimly
  - https://github.com/Punshnut/macos-dimly/blob/dev/LICENSE
  - https://github.com/Punshnut/macos-dimly/releases
  - https://feuerbacher.me/projects/dimly
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Punshnut/macos-dimly/dev/Media/Dimly_Logo.png
    credit: 'Punshnut (Dimly)'
    license: 'AGPL-3.0 repository asset; Dimly name and logo retained by the project'
---

Adjust brightness, color profiles, and DDC/CI contrast and inputs on external monitors from a single menu bar panel. Where a display supports DDC/CI, Dimly sends commands directly to the hardware, including standby sleep and HDMI or DisplayPort input switching. Otherwise, it switches automatically to a dimming overlay so mixed setups remain controllable together.

You can change resolution, refresh rate, ICC profiles, and warm, cool, or inverted gamma filters per monitor, toggle True Tone on supported hardware, and control Night Shift. Named profiles save your settings for quick switching, scheduled changes at fixed times or sunrise and sunset, or automatic activation when a specific monitor connects. A panic shortcut, Control-Option-Shift-P, restores all displays at once.

- A built-in LUT library imports `.cube`, `.3dl`, `.lut`, and `.csv` tables with per-display assignment and backup.
- Global hotkeys control one display or all external monitors, even with the menu bar icon hidden in stealth mode.
- Compared with BetterDisplay, Dimly is free and open source under AGPL-3.0.
- Separate backup and restore exports keep general preferences and per-monitor settings independent.

Dimly requires macOS 14 or later on Intel or Apple silicon. On Apple silicon, HDMI does not carry DDC, so hardware control needs USB-C DisplayPort Alt Mode or Thunderbolt; docks, MST hubs, and DisplayLink adapters can also block DDC. The repository moved to AGPL-3.0 in September 2026, while earlier releases remain under MIT. Unofficial self-built copies are marked as Community Builds and skip auto-updates.
