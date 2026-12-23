---
name: "MirrorAct"
summary: "Shows an iPhone, iPad or Android phone in a device frame on your Mac, for demos, screenshots and recordings."
category: "Utilities"
tags:
  - screen-mirroring
  - iphone
  - android
  - screen-recorder
  - screenshots
  - presentations
  - mcp
alternativeTo:
  - vysor
repository: "https://github.com/sopitz/MirrorAct"
website: "https://mirroract.com"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/sopitz/MirrorAct/blob/develop/LICENSE"
download: "https://github.com/sopitz/MirrorAct/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "sopitz/tap/mirroract"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/sopitz/MirrorAct"
  - "https://github.com/sopitz/MirrorAct/blob/develop/LICENSE"
  - "https://github.com/sopitz/MirrorAct/releases/tag/v0.7.0"
  - "https://mirroract.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sopitz/MirrorAct/blob/develop/Resources/AppIcon.icns
    credit: MirrorAct contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MirrorAct puts your phone's screen on the Mac inside a drawn frame of that model, ready for a demo or a clean recording. Connect an iPhone or iPad by cable, or pick MirrorAct from the device's Screen Mirroring list. Android phones connect over USB or Wi-Fi.

The window holds nothing but the device. Move the pointer over it for a small rail of tools:

- Take a screenshot or start a recording, with or without the frame and background.
- Change the frame color, padding, shadow and background.
- Show the device full screen for an audience.
- Keep it above other windows.

An editor frames screenshots and trims recordings you already have, and places two screenshots side by side.

Android phones can be controlled with the mouse and keyboard straight away. iPhones and iPads need WebDriverAgent, a test agent that you install on the device, so control there is meant for developers. Vysor also mirrors both kinds of phone and runs on several systems. MirrorAct is Mac-only and puts its effort into framing and presenting.

Android support requires Google's adb tool, from Homebrew or the Android SDK, and USB debugging switched on. Copying and translating on-screen text is experimental and off by default. So is a remote API that lets scripts and AI agents tap and type on the device. Translation runs on your Mac unless you choose an online service with your own key.

The app needs an Apple silicon Mac with macOS 15 or later and is notarized by Apple.
