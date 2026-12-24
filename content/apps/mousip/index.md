---
name: "Mousip"
summary: "Switches Spaces and full-screen apps when you tilt a mouse wheel sideways; a middle click can open Mission Control."
category: "Utilities"
tags:
  - mouse
  - window-management
  - desktop
  - menu-bar
repository: "https://github.com/daveleone/mousip"
website: "https://github.com/daveleone/mousip"
license: "MIT"
licenseUrl: "https://github.com/daveleone/mousip/blob/main/LICENSE"
download: "https://github.com/daveleone/mousip/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/daveleone/mousip"
  - "https://github.com/daveleone/mousip/blob/main/LICENSE"
  - "https://github.com/daveleone/mousip/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/daveleone/mousip/releases/download/v0.4.0/Mousip.dmg"
    credit: "The Mousip Authors"
    license: "MIT; upstream app icon, trademarks retained"
---

Tilt a notched mouse wheel left or right to move between Spaces and full-screen apps without lifting your hand. Mousip reads and posts your existing system "Move left/right a space" shortcuts. Built for the HP 480 Comfort Bluetooth Mouse, it works with any mouse that sends wheel tilt as horizontal scrolling (HID "AC Pan"). Trackpads and the Magic Mouse are left untouched.

You can install Mousip with the README shell script, grab the DMG, or build from source using only the Swift 6 Command Line Tools. On first launch, macOS prompts for Accessibility permission, and the app activates once granted.

- Each tilt burst counts as one Space switch, consuming sideways scroll events unless you hold Option or Shift.
- Optional middle click opens Mission Control only on empty areas, leaving links, tabs, buttons, title bars, and middle drags alone.
- Menu bar controls cover pause, invert direction, repeat while held, launch at login, and daily update checks against GitHub Releases.
- Holding Option while opening the menu adds shortcut test buttons and debug logging.

Mousip requires macOS 13 or later and depends on the "Move left/right a space" shortcuts staying enabled in Keyboard settings. Releases are ad-hoc signed, so every update resets Accessibility permission. Local rebuilds do too unless you sign them with a stable certificate. Browser-downloaded DMGs also trigger a Gatekeeper warning until you allow the app in Privacy & Security or run `xattr`.
