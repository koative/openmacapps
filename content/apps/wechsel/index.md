---
name: "wechsel"
summary: "Switches Bluetooth audio devices from a keyboard-driven, Spotlight-style window instead of the menu bar."
category: "Utilities"
tags:
  - bluetooth
  - audio
  - keyboard-shortcuts
repository: https://github.com/friedrichweise/wechsel
website: https://github.com/friedrichweise/wechsel
license: GPL-3.0
licenseUrl: https://github.com/friedrichweise/wechsel/blob/master/LICENSE.md
download: https://github.com/friedrichweise/wechsel/releases
notarized: false
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "No release since May 2022; the repository is archived."
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/friedrichweise/wechsel
  - https://github.com/friedrichweise/wechsel/blob/master/LICENSE.md
  - https://github.com/friedrichweise/wechsel/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/friedrichweise/wechsel/master/wechsel/Assets.xcassets/AppIcon.appiconset/Artboard-3.png
    credit: "Friedrich Weise and wechsel contributors"
    license: "GPL-3.0 repository asset; name and logo retained by the project"
---

Press a global hotkey to open a Spotlight-style search window and switch Bluetooth audio devices with your keyboard instead of the built-in menu bar. Its implementation follows blueutil and relies on Apple's IOBluetooth framework.

The repository is archived and received its last push in May 2022. The latest release, v1.0.2, replaced `recentDevices()` with `IOBluetoothDevice.pairedDevices` to fix an empty device list on macOS 12.4.

macOS may report the downloaded app as damaged and refuse to open it. The README instructs you to clear that warning by running `xattr -cr /Applications/wechsel.app` before launching. You can also install from the developer's Homebrew tap (`friedrichweise/wechsel/wechsel`), though the README still lists the older `brew cask install` command. To build from source, run `carthage update --platform macos` to fetch MASShortcut, LaunchAtLogin, and swift-timeago, then open `wechsel.xcodeproj` in Xcode.
