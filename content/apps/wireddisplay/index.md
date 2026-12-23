---
name: "WiredDisplay"
summary: "Turns an iPad into a second Mac display over a USB-C cable or encrypted local Wi-Fi."
category: "Utilities"
tags:
  - display
  - ipad
  - screen-mirroring
  - usb
alternativeTo:
  - duet-display
repository: "https://github.com/sibawono/WiredDisplay"
website: "https://wireddisplay.bawono.pro"
license: "GPL-3.0"
licenseUrl: "https://github.com/sibawono/WiredDisplay/blob/main/LICENSE"
download: "https://github.com/sibawono/WiredDisplay/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: sibawono/tap/wireddisplay
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/sibawono/WiredDisplay"
  - "https://github.com/sibawono/WiredDisplay/blob/main/LICENSE"
  - "https://github.com/sibawono/WiredDisplay/releases/tag/v0.5.20"
  - "https://wireddisplay.bawono.pro"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sibawono/WiredDisplay/blob/main/macOSHost/Resources/AppIcon.icns
    credit: WiredDisplay contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

WiredDisplay extends or mirrors the Mac's screen on an iPad. The first connection is made with a USB-C data cable and a six-digit code. After pairing, the same iPad can also connect over encrypted local Wi-Fi. Over the cable, the Mac draws at the iPad's own resolution. Duet Display also connects Windows and Android devices, while WiredDisplay is made for a Mac and an iPad only.

- Touch, Apple Pencil and an iPad keyboard can control the Mac. This is off until you enable it.
- Optional parts let the Mac use the speakers, microphone and camera of the iPad.
- Text can be copied between the two, and files can be sent across.
- Another optional part approves some Mac prompts with Touch ID or Face ID on the iPad.

Two apps are needed. The Mac app comes from GitHub, and the iPad app is a beta distributed through Apple's TestFlight. It requires iPadOS 17 or later and must stay in the foreground.

Think twice before making the iPad your only screen. The picture starts after you log in, so it does not show the login window after a restart. Screen Recording permission is required, and touch needs Accessibility. The audio and camera parts are drivers and extensions installed in the system. Remove them in the app's settings before deleting it.

If both devices use the same Apple Account and a plain second screen is enough, the project itself suggests trying Apple's Sidecar first. Version 0.5.20 of the Mac app is notarized by Apple and needs Apple silicon with macOS 14 or later.
