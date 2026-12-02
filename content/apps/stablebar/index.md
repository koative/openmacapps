---
name: "StableBar"
summary: "Configurable macOS menu bar built from widgets, popups and themes, with AeroSpace, yabai or OmniWM support."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - widgets
  - window-management
repository: "https://github.com/Seb-GRAF/StableBar"
website: "https://stablebar.app"
license: "MIT"
licenseUrl: "https://github.com/Seb-GRAF/StableBar/blob/main/LICENSE"
download: "https://github.com/Seb-GRAF/StableBar/releases/latest"
homebrew: "stablebar"
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
sources:
  - "https://github.com/Seb-GRAF/StableBar"
  - "https://github.com/Seb-GRAF/StableBar/blob/main/LICENSE"
  - "https://github.com/Seb-GRAF/StableBar/releases"
  - "https://stablebar.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Seb-GRAF/StableBar/releases/download/v0.12.0-beta.20261107173938.631/StableBar.dmg
    credit: StableBar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

StableBar replaces the macOS menu bar with a bar you arrange from widgets: the active app, a clock, battery, workspaces and more. Any script that prints text or JSON can become a widget, and popups show graphs, lists and controls. You can edit the bar in place or through a JSON file, with undo. A package store lists the commands, hosts and permissions a widget needs before it runs. Workspaces can follow AeroSpace, yabai or OmniWM, or use the macOS Spaces source without a window manager. It suits people who want a SketchyBar-style setup in a native app.

It requires macOS 14 or later on Apple silicon. The README says releases update themselves and points to a getting-started guide for permissions and beta updates. It does not say whether the build is notarized. The project is free and open source under the MIT license.
