---
name: "DualSenseMac"
summary: "Sets up DualSense triggers and haptics on the Mac and turns the controller into a mouse and keyboard."
category: "Games"
tags:
  - gaming
  - input
  - menu-bar
  - wine
  - voice-typing
  - accessibility
repository: "https://github.com/samuelsluiter-cyber/DualSenseMac"
website: "https://samuelsluiter-cyber.github.io/"
license: "MIT"
licenseUrl: "https://github.com/samuelsluiter-cyber/DualSenseMac/blob/master/LICENSE"
download: "https://github.com/samuelsluiter-cyber/DualSenseMac/releases/latest"
freeDownload: true
macos: "15"
arch: apple-silicon
notarized: false
homebrew: samuelsluiter-cyber/tap/dualsensemac
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/samuelsluiter-cyber/DualSenseMac"
  - "https://github.com/samuelsluiter-cyber/DualSenseMac/blob/master/LICENSE"
  - "https://github.com/samuelsluiter-cyber/DualSenseMac/releases/tag/v2.1.1"
  - "https://samuelsluiter-cyber.github.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/samuelsluiter-cyber/DualSenseMac/blob/master/docs/icon.png
    credit: DualSenseMac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DualSenseMac opens up the parts of a PlayStation controller that macOS leaves alone. It works with the DualSense, DualSense Edge and DualShock 4 over USB-C or Bluetooth, from an icon in the menu bar.

- Nine trigger modes, from plain resistance to a bow or a machine gun, are set separately for L2 and R2.
- Sound from a game or the whole system can drive the haptic motors. This needs the USB-C cable.
- On the desktop, the sticks move the pointer, the triggers scroll and a radial menu starts apps, shortcuts or macros.
- Profiles change with the app in front, including Windows games in Whisky or CrossOver.
- A local bridge on port 6969 lets Windows mods made for DSX control the triggers.
- Holding the Mute button dictates text through whisper.cpp, which runs offline and is installed separately with Homebrew.

Adaptive triggers and haptics belong to the DualSense models, so a DualShock 4 is limited to the desktop and mapping features.

Desktop control needs Accessibility permission, dictation needs the microphone, and sound-driven haptics capture system audio. All of these can be refused if you do not use the feature.

Version 2.1.1 needs an Apple silicon Mac with macOS 15 or later. It is ad-hoc signed and not notarized, so the first launch has to be allowed by hand or with the Terminal command on the project page. The interface comes in English, German and French.
