---
name: "OpenNaga"
summary: "Open-source remapper for the Razer Naga V2 HyperSpeed on macOS: side buttons, DPI, polling rate and mouse-stored profiles."
category: "Utilities"
tags:
  - mouse
  - remapping
  - hardware
  - keyboard-shortcuts
alternativeTo:
  - razer-synapse
repository: "https://github.com/Zer0codestuff/OpenNaga"
website: "https://github.com/Zer0codestuff/OpenNaga"
license: "MIT"
licenseUrl: "https://github.com/Zer0codestuff/OpenNaga/blob/main/LICENSE"
download: "https://github.com/Zer0codestuff/OpenNaga/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
sources:
  - "https://github.com/Zer0codestuff/OpenNaga"
  - "https://github.com/Zer0codestuff/OpenNaga/blob/main/LICENSE"
  - "https://github.com/Zer0codestuff/OpenNaga/releases"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "OpenNaga assigning a keyboard shortcut to a mouse side button, with a picture of the mouse and a list of all twelve buttons."
    source: "https://github.com/Zer0codestuff/OpenNaga/blob/10d1a953ca49832fbeda74b55a9c78266c0959d6/Documentation/screenshot-light.png"
    credit: "OpenNaga contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Zer0codestuff/OpenNaga/releases/download/v2.8.0/OpenNaga-v2.8.0.dmg
    credit: OpenNaga contributors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/Zer0codestuff/OpenNaga/blob/10d1a953ca49832fbeda74b55a9c78266c0959d6/Documentation/screenshot-light.png"
    credit: "OpenNaga contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
icon: ./assets/icon.png
---

OpenNaga remaps the 12 side buttons and extra controls of the Razer Naga V2 HyperSpeed, a mouse that Razer Synapse does not support on the Mac. It also sets DPI and polling rate, offers a Hypershift layer for a second set of actions, and switches button assignments when a different app comes to the front. Profiles can be written into the mouse itself so they keep working without the app running. It is for people who want to keep using this mouse on a Mac without Razer's software.

The DMG contains an Apple Silicon build that needs macOS 13 or later; Intel Macs have to build from source. The release is not notarized, so on first launch right-click the app and choose Open, or clear the quarantine flag as the README describes. OpenNaga asks for Accessibility and Input Monitoring permission, and saving a profile to the mouse needs the HyperSpeed USB receiver connected. The project began as a fork of NagaController.
