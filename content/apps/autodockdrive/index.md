---
name: "AutoDockDrive"
summary: "Adds external drives to the Dock when you plug them in and removes them when you eject them."
category: "Utilities"
tags:
  - dock
  - external-drives
  - automation
  - menu-bar
repository: "https://github.com/willyhay22/AutoDockDrive"
website: "https://github.com/willyhay22/AutoDockDrive"
license: "MIT"
licenseUrl: "https://github.com/willyhay22/AutoDockDrive/blob/main/LICENSE"
download: "https://github.com/willyhay22/AutoDockDrive/releases/latest"
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/willyhay22/AutoDockDrive"
  - "https://github.com/willyhay22/AutoDockDrive/blob/main/LICENSE"
  - "https://github.com/willyhay22/AutoDockDrive/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/willyhay22/AutoDockDrive/main/Assets/icon.iconset/icon_512x512%402x.png"
    credit: "wihay"
    license: "MIT; upstream app icon, trademarks retained"
---

Plug in an external drive, SD card, or USB stick, and AutoDockDrive puts a shortcut to it on the right side of your Dock until you eject it.

- Skips disk images, app installers, and Time Machine backups, and lets you exclude drives you keep plugged in permanently.
- Adds optional SMB and AFP network drive shortcuts through a checkbox in the Preferences Filters tab.
- Opens, ejects, or copies the path of any connected drive directly from its menu bar icon.
- Lets you pick how mounted volumes display in the Dock, such as folder or stack and list or grid.
- Cleans up leftover Dock folders after wake if you unplug a drive while your Mac sleeps.

Each time a drive mounts, AutoDockDrive writes Dock preferences with `defaults export` and `import`, then restarts the Dock with `killall Dock`. That brief refresh takes roughly 0.5 to 1.0 seconds. Network volumes stay ignored until you enable them in Preferences.

It requires macOS 12.0 or newer and uses the MIT license. The README lists Apple Silicon and Intel, though the v1.3.0 release notes say that release ships only an Apple Silicon build. You can install it via Homebrew or build it without Xcode using `./Scripts/build.sh`. Because it is not on the Mac App Store, macOS may block the first launch until you click Open Anyway in System Settings under Privacy & Security.
