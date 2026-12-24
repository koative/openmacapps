---
name: "PurelyTab"
summary: "Keyboard window switcher for macOS: ⌘Tab shows window thumbnails across all displays, with themes and arrow-key navigation."
category: "Utilities"
tags:
  - app-switcher
  - window-management
  - keyboard-shortcuts
repository: "https://github.com/dengshenkk/purelyTab"
website: "https://github.com/dengshenkk/purelyTab"
license: "MIT"
licenseUrl: "https://github.com/dengshenkk/purelyTab/blob/main/LICENSE"
download: "https://github.com/dengshenkk/purelyTab/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/dengshenkk/purelyTab"
  - "https://github.com/dengshenkk/purelyTab/blob/main/LICENSE"
  - "https://github.com/dengshenkk/purelyTab/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/dengshenkk/purelyTab/releases/download/v1.0.0/PurelyTab-1.0.0.dmg"
    credit: "PurelyTab contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press ⌘Tab to bring up a grid of window thumbnails across every display. PurelyTab switches between windows of the same app with ⌘`, cycles backward with ⌘Shift Tab, and can follow the cursor to the active monitor.

- Navigate with arrow keys, Tab, or number shortcuts; confirm with Return or cancel with Esc.
- Adjust thumbnail size, column count, colors, corner radius, and translucent themes.
- Toggle the menu bar icon and turn on launch at login.
- Follow the system language automatically in English or Simplified Chinese.
- Check for updates inside the app with Sparkle.

PurelyTab requires macOS 12 or later on Intel and Apple silicon Macs. Several items remain unfinished on its roadmap: grouping windows by app, custom shortcuts, window search, and virtual desktop support. Homebrew installation is not available yet, and building from source requires Xcode 14 or newer with Swift 5.5. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.
