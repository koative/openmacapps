---
name: "Frost"
summary: "Menu bar manager that tucks rarely used icons away and reveals them with one click, styled with Liquid Glass."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - native
alternativeTo:
  - bartender
repository: "https://github.com/frostbar/frost"
website: "https://github.com/frostbar/frost"
license: "MIT"
licenseUrl: "https://github.com/frostbar/frost/blob/main/LICENSE"
download: "https://github.com/frostbar/frost/releases"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/frostbar/frost"
  - "https://github.com/frostbar/frost/blob/main/LICENSE"
  - "https://github.com/frostbar/frost/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/frostbar/frost/main/Frost/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "Kyle Zhang"
    license: "MIT; upstream app icon, trademarks retained"
---

Click the snowflake in your menu bar to show Hidden icons, or Option-click to reveal Always Hidden items too. Icons can hide again after a delay, when a menu closes, or when you switch apps. Unlike Bartender, Frost is open source under the MIT license, with no accounts or analytics.

- Sorts icons into Visible, Hidden, and Always Hidden sections using a drag-and-drop layout editor.
- Shows hidden icons in the Frost Bar glass grid on notched displays, or expands them inline elsewhere.
- Keeps relaunched icons in their assigned sections and routes new apps into Hidden.
- Supports multiple displays, launch at login, and English or Simplified Chinese.
- Lacks global hotkeys, hover or scroll triggers, menu bar styling, and icon search.

Frost requires macOS 26 Tahoe or macOS 27 on Apple silicon or Intel and leaves macOS 28 and later untouched. Hiding needs no permissions; the Frost Bar and editor need Accessibility, while optional Screen Recording shows real icon images. It is Developer ID signed and notarized.

Its only network call is a daily EdDSA-verified Sparkle check against GitHub Releases, and cached icons expire after 30 days in `~/Library/Caches/dev.frost.Frost/items/`. On macOS 27, some actions briefly reveal the menu bar, Option-clicks act as plain clicks, and notched or multi-display setups still need verification.
