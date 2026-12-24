---
name: "MenuBarCollapse"
summary: "Menu bar divider that hides crowded icons behind one click and re-hides them after a set delay."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - native
alternativeTo:
  - bartender
repository: "https://github.com/turhe123/menu-bar-collapse"
website: "https://turhe123.github.io/menu-bar-collapse/"
license: "MIT"
licenseUrl: "https://github.com/turhe123/menu-bar-collapse/blob/main/LICENSE"
download: "https://github.com/turhe123/menu-bar-collapse/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/turhe123/menu-bar-collapse"
  - "https://github.com/turhe123/menu-bar-collapse/blob/main/LICENSE"
  - "https://github.com/turhe123/menu-bar-collapse/releases/latest"
  - "https://turhe123.github.io/menu-bar-collapse/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/turhe123/menu-bar-collapse/main/Sources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Or Davidai Bachar"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold Command and drag cluttered menu bar icons to the left of the divider, then click the chevron to hide or show them. MenuBarCollapse runs as an accessory app with no Dock icon and restores hidden icons if you quit while collapsed.

Unlike Bartender, MenuBarCollapse is free and open source under MIT. The app is intentionally smaller, with no accounts or subscriptions. MenuBarCollapse warns you if the divider slips right of the chevron or if the menu bar runs out of room.

- Set the auto-hide timer in 5-second steps from 15 seconds default up to 600 seconds, or turn it off.
- Toggle visibility from anywhere with the global Option-Command-B shortcut, which you can re-record or clear without Accessibility access.
- Enable expand on hover, hide the chevron when expanded, or pick a line or dot divider style.
- Enable launch at login or open the quick menu by right-clicking or Option-clicking the chevron.

MenuBarCollapse requires macOS 14 or later and cannot list other apps' icons; on notched MacBooks, icons right of the divider can still disappear under the notch. MenuBarCollapse makes no network calls, collects no analytics, and skips Accessibility and Screen Recording permissions, asking for a notification only if the bar is too crowded. The build is ad-hoc signed and not notarized. Clear quarantine with `xattr -cr` before first launch. The app was written with AI and has had less human review.
