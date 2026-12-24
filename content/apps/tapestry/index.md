---
name: "Tapestry"
summary: "Maps three- to five-finger trackpad taps, holds, and swipes to key presses, Shortcuts, and apps."
category: "Utilities"
tags:
  - gestures
  - trackpad
  - shortcuts
  - menu-bar
  - utilities
repository: "https://github.com/HMDRAMS-DEV/tapestry"
website: "https://tapestry.ramihmd.com"
license: "MIT"
licenseUrl: "https://github.com/HMDRAMS-DEV/tapestry/blob/main/LICENSE"
download: "https://github.com/HMDRAMS-DEV/tapestry/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/HMDRAMS-DEV/tapestry"
  - "https://github.com/HMDRAMS-DEV/tapestry/blob/main/LICENSE"
  - "https://github.com/HMDRAMS-DEV/tapestry/releases"
  - "https://tapestry.ramihmd.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/HMDRAMS-DEV/tapestry/main/Tapestry/AppIcon.iconset/icon_512x512%402x.png"
    credit: "Rami Alhamad"
    license: "MIT; upstream app icon, trademarks retained"
---

Rest three fingers on your trackpad to hold Option for push-to-talk, or swipe four fingers diagonally to trigger a Shortcut. Tapestry sits in the menu bar and turns three-, four-, and five-finger trackpad motions into keyboard input, Shortcuts, or app launches without needing BetterTouchTool.

- Taps lift within 0.6 seconds and ignore touches shorter than the adjustable tap press time (200 ms by default).
- Holds keep a key pressed until you lift your fingers.
- Swipes cover about a third of the trackpad height within one second, staying within 20 degrees for straight lines or 12 degrees for diagonals.
- Record Gesture fills in the finger count and motion when you perform it on the trackpad, without running the action during setup.
- Actions press any key or shortcut, run a Shortcuts.app shortcut by name, or open an app or link.

Tapestry requires macOS 15 or later on Apple silicon and Accessibility permission to post key events. Because it only listens to the trackpad, macOS may act on the same gesture unless you turn off or remap conflicting gestures in System Settings.

The release DMG is signed and notarized; building from source needs only the Xcode Command Line Tools, though ad-hoc rebuilds reset the Accessibility grant without a local signing certificate. Tapestry uses Apple's private MultitouchSupport framework, which future macOS updates could break. It has no network access, no analytics, and stores only your gestures.
