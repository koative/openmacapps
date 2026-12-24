---
name: "RuSwitcher"
summary: "Fixes words typed in the wrong keyboard layout with a modifier tap or automatically, for any pair of installed layouts."
category: "Utilities"
tags:
  - keyboard
  - languages
  - input
  - menu-bar
alternativeTo:
  - punto-switcher
repository: https://github.com/rashn/RuSwitcher
website: https://ruswitcher.app
license: "MIT"
licenseUrl: https://github.com/rashn/RuSwitcher/blob/main/LICENSE
download: https://ruswitcher.app/en/download/
macos: "13"
arch: both
homebrew: "ruswitcher"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/rashn/RuSwitcher
  - https://github.com/rashn/RuSwitcher/blob/main/LICENSE
  - https://github.com/rashn/RuSwitcher/blob/main/TRADEMARKS.md
  - https://ruswitcher.app/en/download/
  - https://github.com/rashn/RuSwitcher/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/rashn/RuSwitcher/main/macos/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "Rashns (RuSwitcher)"
    license: "Not covered by the MIT code license; the RuSwitcher name and icon are reserved by the author (TRADEMARKS.md)"
---

Tap Option after typing a word in the wrong keyboard layout, and RuSwitcher rewrites it in place. A second tap undoes the change. The same trigger converts selected text. RuSwitcher works across any two installed layouts, typing Unicode directly and falling back to the clipboard only in unusual apps.

On macOS 27.3 and later, new setups must manually add RuSwitcher under System & App Protection Override and choose Bypass System Protections; existing permissions survive upgrading. Choose Apps does not work here, since RuSwitcher operates in every app.

Optional automatic conversion, marked beta and off by default, checks finished words against the macOS dictionary with app, never-convert, and always-convert exception lists. It avoids auto-converting into Greek, Polish, Czech, Hungarian, and other layouts whose macOS spell checkers accept any word. Hebrew right-to-left conversion, Screen Sharing support, and the cursor layout flag remain experimental or beta, and Hebrew has no localized interface.

RuSwitcher is a free, open-source alternative to Punto Switcher for Apple silicon and Intel Macs on macOS 13 or later, and it is also available via Homebrew. The developer says there is no telemetry and keystrokes stay on your Mac; the optional extended dictionary is a separate 250 KB download.
