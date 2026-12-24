---
name: "Thor"
summary: "Assigns global keyboard shortcuts to chosen Mac apps so you can open or switch to them with one keystroke."
category: "Productivity"
tags:
  - launcher
  - app-switcher
  - keyboard-shortcuts
repository: https://github.com/gbammc/Thor
website: https://github.com/gbammc/Thor
license: "MIT"
licenseUrl: https://github.com/gbammc/Thor/blob/master/LICENSE
download: https://github.com/gbammc/Thor/releases/latest
macos: "12"
arch: both
notarized: true
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "No release or commit since September 2024."
homebrew: "thor"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/gbammc/Thor
  - https://github.com/gbammc/Thor/blob/master/LICENSE
  - https://github.com/gbammc/Thor/releases/latest
  - https://formulae.brew.sh/cask/thor
  - https://apps.apple.com/app/thor/id1120999687
  - https://github.com/gbammc/Thor/blob/master/README.md
  - https://github.com/gbammc/Thor/releases/tag/1.5.14
  - https://github.com/gbammc/Thor/releases/tag/1.5.11
  - https://github.com/gbammc/Thor/releases/tag/1.5.3
  - https://github.com/gbammc/Thor/releases/tag/1.5.16
  - https://github.com/gbammc/Thor/commits/master
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/gbammc/Thor/master/Design/Icon.png
    credit: "Alvin Zhu"
    license: "MIT repository asset; name and icon retained by Alvin Zhu"
---

Press a keyboard shortcut and Thor opens the Mac app you bound to it. You assign shortcuts to the apps you open most so launching takes a single key combination.

The project relies on the MASShortcut library and takes its interface idea from Pomodoro One. It keeps a narrow scope centered on hotkey app launching and switching.

- Install from the Mac App Store or download the zipped release from GitHub.
- Build from source with Xcode 13.1 or later and CocoaPods after running `pod install`.
- Licensed under MIT, with active releases still published on GitHub.

Thor runs on macOS 12 or later on Apple silicon and Intel Macs. Because the repository uses CocoaPods for dependency management, building it yourself takes an extra setup step beyond Xcode. The build is notarized, so macOS opens it normally.
