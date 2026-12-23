---
name: "Sony Hub"
summary: "Controls noise canceling, equalizer and device switching on Sony headphones from the Mac menu bar."
category: "Media"
tags:
  - headphones
  - bluetooth
  - equalizer
  - menu-bar
  - audio
  - notch
repository: "https://github.com/gst537/SonyHub"
website: "https://gst537.github.io/SonyHub/"
license: "MIT"
licenseUrl: "https://github.com/gst537/SonyHub/blob/main/LICENSE"
download: "https://github.com/gst537/SonyHub/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: false
homebrew: gst537/tap/sony-hub
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/gst537/SonyHub"
  - "https://github.com/gst537/SonyHub/blob/main/LICENSE"
  - "https://github.com/gst537/SonyHub/releases/tag/v1.2.2"
  - "https://gst537.github.io/SonyHub/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gst537/SonyHub/releases/download/v1.2.2/Sony-Hub-v1.2.2-macOS-Universal.dmg
    credit: Sony Hub contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Connect a pair of Sony headphones and Sony Hub gives you the controls that otherwise sit in Sony's phone app. Click the menu bar icon to switch between noise canceling, ambient sound and off, pick an equalizer preset or read the battery level. Option-click the icon to go straight to the next noise mode.

The main window has the rest:

- a five-band or ten-band equalizer, depending on the model, stored in the headphones so your phone gets it too
- the Background Music and Cinema modes of newer models
- a switch for which connected device plays, and a lock that keeps it there
- Speak-to-Chat, adaptive volume and the automatic power-off timer
- the battery of each earbud and the case

A banner under the notch appears when the headphones connect. It can be turned off.

The list of supported models covers the WH-1000XM2 to XM6, the WF-1000XM4 to XM6, several WH-CH and ULT models and the LinkBuds line. Sony Hub asks the headphones what they can do and hides the rest. Older models, such as the WH-1000XM3, get fewer controls.

It talks to the headphones over Bluetooth with a protocol worked out by an earlier open-source project. Sony has no part in it, and a firmware update could change how things work.

Sony Hub needs macOS 12 or later and is a universal app. It is ad-hoc signed and not notarized, so the first launch must be allowed in Privacy & Security.
