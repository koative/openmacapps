---
name: "Dimmerly"
summary: "Controls brightness, warmth and contrast of each display from the menu bar, with DDC/CI for monitors, presets and schedules."
category: "Utilities"
tags:
  - display
  - monitors
  - brightness
  - menu-bar
  - night-shift
repository: "https://github.com/olujicz/Dimmerly"
website: "https://dimmerly.olujic.in.rs/"
license: "MIT"
licenseUrl: "https://github.com/olujicz/Dimmerly/blob/main/LICENSE"
download: "https://github.com/olujicz/Dimmerly/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "olujicz/dimmerly/dimmerly"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/olujicz/Dimmerly"
  - "https://github.com/olujicz/Dimmerly/blob/main/LICENSE"
  - "https://github.com/olujicz/Dimmerly/releases/tag/v1.5.1"
  - "https://dimmerly.olujic.in.rs/"
  - "https://github.com/olujicz/Dimmerly/blob/main/CHANGELOG.md"
  - "https://apps.apple.com/app/dimmerly/id6759058022"
  - "https://github.com/olujicz/homebrew-dimmerly/blob/main/Casks/dimmerly.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/olujicz/Dimmerly/releases/download/v1.5.1/Dimmerly-1.5.1.dmg
    credit: Dimmerly contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Dimmerly gathers the controls for every connected display into one menu bar panel. Each screen gets its own sliders for brightness, warmth and contrast, plus a switch to blank it. External monitors that speak DDC/CI are changed in hardware, and the rest fall back to software dimming; volume and input source can be set over DDC too.

Presets save a whole display setup and bring it back with a click or a global shortcut. Schedules apply settings at a fixed time or at sunrise and sunset, which needs Location access. Colour temperature can change by itself through the day, and an optional auto-dim lowers brightness after a period of inactivity.

- Desktop widgets and Shortcuts actions.
- On macOS 26, Control Center and menu bar controls for dimming, Auto Warmth and presets.
- An experimental native brightness mode for some external displays, off by default.
- VoiceOver labels and Reduce Motion support.

Global shortcuts in the direct download need the Accessibility permission. Dimmerly collects no analytics.

The direct download needs macOS 15 or later and is a universal build, signed and notarized. It updates itself and is the edition with DDC/CI controls and display sleep. A sandboxed edition is sold on the Mac App Store, and a Homebrew tap installs the direct build.
