---
name: "DeskPad"
summary: "Creates a virtual display shown in a window, so you can screen-share one readable workspace instead of a huge monitor."
category: "Utilities"
tags:
  - display
  - screen-sharing
  - presentations
  - meetings
repository: https://github.com/Stengo/DeskPad
website: https://github.com/Stengo/DeskPad
license: "MIT"
licenseUrl: https://github.com/Stengo/DeskPad/blob/main/LICENSE.md
download: https://github.com/Stengo/DeskPad/releases
macos: "13"
homebrew: "deskpad"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Stengo/DeskPad
  - https://github.com/Stengo/DeskPad/blob/main/LICENSE.md
  - https://github.com/Stengo/DeskPad/releases
  - https://github.com/Stengo/DeskPad/blob/main/README.md
  - https://github.com/Stengo/DeskPad/blob/main/DeskPad/Frontend/Screen/ScreenViewController.swift
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Stengo/DeskPad/main/DeskPad/Assets.xcassets/AppIcon.appiconset/Icon-256.png
    credit: "Bastian Andelefski and DeskPad contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

DeskPad adds a second, virtual screen to your Mac and shows its contents in an ordinary window. Drag the slides, browser or editor you want to present onto that screen, then share the DeskPad window in your video call. Viewers see only what you put there.

This is most useful with a very large or ultrawide monitor, where sharing the whole screen leaves text tiny for everyone else. The system treats the virtual screen like a monitor you have just plugged in, so windows go back to their earlier arrangement when you launch the app.

Change the resolution in System Settings and the window follows. The choices run from 1280 × 720 to 5120 × 2160, covering 16:9, 16:10 and several ultrawide shapes, at 60 Hz.

Finding your pointer is easy. When it moves onto the virtual screen, the DeskPad title bar turns blue and the window comes to the front. You can also click inside the window to jump the pointer to that spot.

DeskPad requires macOS 13 or later and may need Screen Recording permission. If it is enabled but the window still does not work, switch the permission off and on, then restart the app. Homebrew offers a cask, and the GitHub releases page has a zip. The latest release, 1.3.2 from October 2024, fixed an invisible cursor on macOS Sequoia.
