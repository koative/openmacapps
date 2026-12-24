---
name: "KeyLit"
summary: "Menu bar toggle for the keyboard backlight that switches between off and its dimmest level."
category: "Utilities"
tags:
  - keyboard
  - menu-bar
  - brightness
  - backlight
repository: "https://github.com/vuongp/keylit"
website: "https://github.com/vuongp/keylit"
license: "MIT"
licenseUrl: "https://github.com/vuongp/keylit/blob/main/LICENSE"
download: "https://github.com/vuongp/keylit/releases"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/vuongp/keylit"
  - "https://github.com/vuongp/keylit/blob/main/LICENSE"
  - "https://github.com/vuongp/keylit/releases"
---

Click the menu bar icon once to flip your keyboard backlight between off and its dimmest level. KeyLit writes a value of 0.0 to turn the light off and 0.0001 to keep it faintly lit. When you are done with it, right-click or Control-click the icon to open a small menu and quit the app.

That single toggle is the entire app, with no other brightness steps or settings. KeyLit also links dynamically to Apple's private CoreBrightness framework using reverse-engineered headers. Private APIs are undocumented and can change in future macOS releases, which may stop the toggle from working.

It runs without external command-line subprocesses or Homebrew packages. The code adapts the core logic of mac-brightnessctl, which drew inspiration from KBPulse, and ships as a disk image on GitHub under the MIT license. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.
