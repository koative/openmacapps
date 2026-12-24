---
name: "MacTap"
summary: "Runs shortcuts when you knock your MacBook or desk on M2 and later or M1 Pro, Max, or Ultra Macs."
category: "Utilities"
tags:
  - automation
  - shortcuts
  - accessibility
  - sensors
repository: "https://github.com/jaskirat1616/mactap-app"
website: "https://mactap.vercel.app"
license: "MIT"
licenseUrl: "https://github.com/jaskirat1616/mactap-app/blob/main/LICENSE"
download: "https://github.com/jaskirat1616/mactap-app/releases"
arch: apple-silicon
macos: "14.6"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jaskirat1616/mactap-app"
  - "https://github.com/jaskirat1616/mactap-app/blob/main/LICENSE"
  - "https://github.com/jaskirat1616/mactap-app/releases"
  - "https://mactap.vercel.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jaskirat1616/mactap-app/main/MacTap/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Jaskirat Singh"
    license: "MIT; upstream app icon, trademarks retained"
---

Knock once, twice, or three times on your MacBook chassis, or on the desk under a still laptop, to fire a shortcut from the menu bar. You can map taps to copy, paste, screenshots, media controls, or Accept, and split the left and right edges into separate action sets. Built-in presets cover Daily, Coding, Capture, Media, and Focus. You can also set per-app maps, such as Accept, Reject, and Save in Cursor.

Hardware support is the main catch. MacTap needs macOS 14.6 or later and a MacBook with an SPU HID motion sensor. Supported models are M2 and later, plus M1 Pro, Max, and Ultra. Original M1 MacBook Air models and some other M1 laptops cannot detect knocks, and MacTap does not fall back to rebinding arrow keys.

Knock detection runs without special permissions, but sending shortcuts requires Accessibility access. Settings in the menu bar adjust layout, actions, and sensitivity. Taps are classified on the device, nothing is uploaded, and gesture maps stay in local defaults. The app is Developer ID signed and notarized. Documentation conflicts on whether the disk image itself is signed, so prefer the zip archive if a tool flags the disk image.
