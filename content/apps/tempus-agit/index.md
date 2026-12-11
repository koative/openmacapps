---
name: "Tempus Agit"
summary: "Tells the time with digits that shape live physics experiments, from wave scattering to pipe flow, one per minute."
category: "Utilities"
tags:
  - clock
  - simulation
  - desktop
repository: "https://github.com/cmccomb/tempus-agit"
website: "https://github.com/cmccomb/tempus-agit"
license: "MIT"
licenseUrl: "https://github.com/cmccomb/tempus-agit/blob/main/LICENSE"
download: "https://github.com/cmccomb/tempus-agit/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-08"
verified: "2026-12-08"
sources:
  - "https://github.com/cmccomb/tempus-agit"
  - "https://github.com/cmccomb/tempus-agit/blob/main/LICENSE"
  - "https://github.com/cmccomb/tempus-agit/blob/main/CHANGELOG.md"
  - "https://github.com/cmccomb/tempus-agit/releases/tag/v0.9.0"
  - "https://github.com/koative/openmacapps/issues/108"
screenshots:
  - src: "./assets/screenshot.png"
    alt: "A grid of Tempus Agit experiments, each showing the time 14:48 shaped by a different simulation such as thermal diffusion, pipe flow or fracture."
    source: "https://github.com/cmccomb/tempus-agit/blob/main/docs/media/tempus-agit-overview.png"
    credit: "Chris McComb"
assets:
  - path: "./assets/screenshot.png"
    source: "https://github.com/cmccomb/tempus-agit/blob/main/docs/media/tempus-agit-overview.png"
    credit: "Chris McComb"
    license: "MIT; upstream project documentation asset"
  - path: ./assets/icon.png
    source: https://github.com/cmccomb/tempus-agit/releases/download/v0.9.1/Tempus-Agit-0.9.1-macOS-universal.zip
    credit: Chris McComb
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tempus Agit fills the screen with the current time and runs a physics experiment inside or around the digits. Waves scatter off the numerals, heat spreads through their strokes, fluid flows through them as if they were pipes, and loaded digits crack. A legend names the active experiment and the quantity its colours show.

Version 0.9.0 has 26 experiments. Each one runs for a clock minute, then hands its field over to the next as the new minute rebuilds the digits. Press Command-comma to open Settings, where you can:

- switch individual experiments on or off
- choose one of three palettes
- set how many minutes each experiment stays on screen
- show seconds

Select a single experiment and it repeats. Esc closes Settings and Command-Q quits.

The Mac app is a full-screen WebKit window that loads the project's web version from files inside the bundle, so it needs no network. The same code runs in a browser from a local checkout. A screen saver build exists, but you compile it yourself with npm; the release ships only the app.

The download is a universal app for Apple silicon and Intel Macs on macOS 13 or later. It is ad hoc signed and not notarized, so macOS may ask you to confirm the first launch. The project is young, with its first public releases in December 2026.
