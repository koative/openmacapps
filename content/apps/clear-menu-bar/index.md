---
name: "Clear Menu Bar"
summary: "Makes the macOS menu bar transparent by drawing the wallpaper behind it, for static images."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - wallpaper
repository: "https://github.com/zorth64/ClearMenuBar"
website: "https://github.com/zorth64/ClearMenuBar"
license: "GPL-3.0"
licenseUrl: "https://github.com/zorth64/ClearMenuBar/blob/main/LICENSE"
download: "https://github.com/zorth64/ClearMenuBar/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/zorth64/ClearMenuBar"
  - "https://github.com/zorth64/ClearMenuBar/blob/main/LICENSE"
  - "https://github.com/zorth64/ClearMenuBar/releases"
  - "https://github.com/zorth64/ClearMenuBar/blob/main/ClearMenuBar/AppDelegate.swift"
  - "https://github.com/zorth64/ClearMenuBar/blob/main/ClearMenuBar/PreferencesView.swift"
  - "https://github.com/zorth64/ClearMenuBar/blob/main/ClearMenuBar/BackdropLayer/BackdropLayerView.swift"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/zorth64/ClearMenuBar/releases/download/v1.2/ClearMenuBar-v1.2.dmg"
    credit: "zorth64"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Clear Menu Bar makes the menu bar look see-through by painting the matching strip of your wallpaper behind it. You keep a still image as the desktop picture, and the app lines up the part under the menu bar. It follows light and dark mode.

How well it works depends on the Reduce Transparency setting under Accessibility:

- With the setting on, it handles a single JPG or PNG wallpaper or a folder of several.
- With the setting off, only a single image is supported, through an experimental option in the app's settings.
- Dynamic, aerial and motion wallpapers do not work in either case.

The experimental option changes your desktop. It makes a copy of the wallpaper with a black band across the menu bar area and sets that copy as the desktop picture. If anything looks wrong, the app's own advice is to switch the option off and turn Reduce Transparency back on.

Set the wallpaper to Fill Screen, since that is the only placement the project supports. The overlay is built for the main display, so do not count on it for a second monitor. The app sits in the menu bar, where you open its settings.

Version 1.2 requires macOS 14 Sonoma or later. The project says support for Ventura is planned for a future update.
