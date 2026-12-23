---
name: "Glide"
summary: "Adds trackpad gestures for snapping windows, switching apps and changing volume or brightness along the edges."
category: "Utilities"
tags:
  - trackpad
  - gestures
  - window-management
  - app-switcher
  - menu-bar
  - keyboard-shortcuts
repository: https://github.com/Vatsal057/Glide
website: https://github.com/Vatsal057/Glide
license: "MIT"
licenseUrl: https://github.com/Vatsal057/Glide/blob/main/LICENSE
download: https://github.com/Vatsal057/Glide/releases/latest
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/Vatsal057/Glide
  - https://github.com/Vatsal057/Glide/blob/main/LICENSE
  - https://github.com/Vatsal057/Glide/releases/tag/v2.5.0
  - https://github.com/Vatsal057/Glide/blob/main/USAGE.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/Vatsal057/Glide/releases/download/v2.5.0/Glide-v2.5.0.dmg
    credit: Glide contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glide gives a Mac trackpad more gestures than System Settings offers. Swipes, clicks, force clicks and holds with three, four or five fingers can each trigger an action, and a set of defaults works right after installation.

- Four fingers up maximizes a window, down restores it, and left or right snaps it to half the screen.
- Three fingers sideways open an app switcher that also lets you pick between the windows of one app.
- Sliding a finger along the right edge changes the volume, and the left edge changes brightness.
- TrackPoint mode turns a resting finger into a pointing stick, so the cursor keeps moving without lifting your hand.

Each rule can depend on a held key, the app in front or the state of the window. Actions include menu items, key sequences, Shortcuts and shell scripts, and the same actions can be bound to global hotkeys. Settings live in one YAML file that you can export and edit.

Three-finger swipes may clash with the gestures macOS uses for Mission Control and Spaces. If so, turn one of the two off. Glide reads the trackpad through a private Apple framework, which a macOS update could change.

Accessibility access is required, and Screen Recording is optional. Another open-source window manager is also called Glide, and the Homebrew cask named glide installs that one. This app comes from its GitHub page only. Version 2.5.0 is universal, ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
