---
name: "Mirrorcord"
summary: "Shows an iPhone in a Mac window and lets you tap, swipe and type on it over USB or Wi-Fi."
category: "Utilities"
tags:
  - iphone
  - ios
  - remote-control
  - usb
alternativeTo:
  - vysor
repository: "https://github.com/az-13/mirrorcord"
website: "https://az-13.github.io/mirrorcord/"
license: "MIT"
licenseUrl: "https://github.com/az-13/mirrorcord/blob/main/LICENSE"
download: "https://github.com/az-13/mirrorcord/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/az-13/mirrorcord"
  - "https://github.com/az-13/mirrorcord/blob/main/LICENSE"
  - "https://github.com/az-13/mirrorcord/releases/tag/v2.0.0"
  - "https://az-13.github.io/mirrorcord/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/az-13/mirrorcord/releases/download/v2.0.0/Mirrorcord-2.0.0.dmg"
    credit: "az-13"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Plug an iPhone into the Mac and its screen appears in a window. A click is a tap, a drag is a swipe, a pinch on the trackpad zooms, and the Mac keyboard types into the phone. Buttons under the picture act as Home, the app switcher, volume and lock, and another saves a screenshot to the desktop.

Apple's iPhone Mirroring needs macOS 15 and either Apple silicon or a T2 chip, and it is switched off in the European Union. Mirrorcord works on older Intel Macs, including those kept current with OpenCore Legacy Patcher. Vysor also mirrors iPhones but began with Android; Mirrorcord does only the iPhone and has no paid tier or account.

Setup depends on what you want:

- To watch over the cable, tap Trust on the phone.
- To control it, turn on Developer Mode, after which Mirrorcord loads Apple's developer image onto the phone.
- To drop the cable, connect it once, then keep both devices on the same Wi-Fi. This needs Developer Mode as well.

The phone must stay unlocked, and passcode, Apple Pay and some banking screens may ignore remote input. Only plain English letters, digits and symbols can be typed directly. For accents or emoji, Command-V sends the Mac's clipboard. Sound reaches the Mac over the cable but not over Wi-Fi.

So far the author has tested one iPhone SE on iOS 27 with one 2015 MacBook Pro. Version 2.0.0 is a universal build for macOS 13 or later. It is signed with the author's own certificate rather than an Apple one and is not notarized, so you allow the first launch in Privacy & Security.
