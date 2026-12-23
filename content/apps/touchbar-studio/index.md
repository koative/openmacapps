---
name: "TouchBar Studio"
summary: "Fills the MacBook Pro Touch Bar with your own keys, live widgets, sliders and small apps."
category: "Utilities"
tags:
  - touch-bar
  - customization
  - keyboard
  - widgets
  - pomodoro
repository: "https://github.com/csmunozgonzalez/touchbar-studio"
website: "https://github.com/csmunozgonzalez/touchbar-studio"
license: "GPL-3.0"
licenseUrl: "https://github.com/csmunozgonzalez/touchbar-studio/blob/main/LICENSE"
download: "https://github.com/csmunozgonzalez/touchbar-studio/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/csmunozgonzalez/touchbar-studio"
  - "https://github.com/csmunozgonzalez/touchbar-studio/blob/main/LICENSE"
  - "https://github.com/csmunozgonzalez/touchbar-studio/releases/tag/v1.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/csmunozgonzalez/touchbar-studio/blob/main/Resources/AppIcon.icns
    credit: TouchBar Studio contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TouchBar Studio replaces the default strip above the keyboard with a layout you design. Keys can have any width, color and icon, and a preview in the editor shows the result before it reaches the Touch Bar. Several profiles can be stored and switched with one tap.

- The right end holds items such as volume, microphone mute, battery, clock, processor load and the current song from Spotify or Apple Music.
- One slider controls the brightness of the display, the Touch Bar itself or the keyboard light.
- Six mini-apps are built in: a Pomodoro timer, keep awake, a stopwatch, weather, a to-do list and clipboard history.
- Keys can snap windows, start apps or run shell scripts and Shortcuts.
- Five idle animations play when the bar is unused.

It works only on a MacBook Pro that has a Touch Bar, a part Apple stopped fitting to new models in 2023.

Scripts and shortcuts have to be reviewed and approved before they can run, and that also applies to imported layouts. Clipboard history is off at first and kept in memory only. An exported configuration can contain private paths and tasks, so look through it before sharing.

Accessibility permission is optional and enables window snapping, spelling correction, hotkeys and pasting. The brightness controls use private macOS functions, which an update could break. Version 1.2.0 is a universal build for Apple silicon and Intel with macOS 14 or later. It is signed with a development certificate and not notarized, so the first launch has to be approved. English and Spanish are included.
