---
name: Pock
summary: Put a Dock, media controls, system status and other widgets on the Touch Bar of older MacBook Pro models.
category: Utilities
tags:
  - touch-bar
  - widgets
  - dock
  - customization
  - menu-bar
repository: https://github.com/pock/pock
website: https://pock.app
license: MIT
licenseUrl: https://github.com/pock/pock/blob/main/LICENSE.md
download: https://pock.app
freeDownload: true
homebrew: "pock"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/pock/pock
  - https://github.com/pock/pock/blob/main/LICENSE.md
  - https://github.com/pock/pock/releases
  - https://pock.app
  - https://formulae.brew.sh/cask/pock
  - https://github.com/pock/pock/blob/main/README.md
  - https://github.com/pock/pock/releases/tag/0.9.0-22
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/pock/pock/main/Pock/Bundle/Assets.xcassets/AppIcon.appiconset/Icon-512.png
    credit: Pierluigi Galdi and Pock contributors
    license: MIT repository asset; Pock name and icon retained by the project
---

Pock takes over the Touch Bar and fills it with widgets you arrange yourself. The main one is a copy of your Dock, notification badges included, so you can switch apps with the on-screen Dock out of the way.

Other bundled widgets cover common controls:

- Now Playing: tap to play or pause, swipe to change track
- An Escape key
- Clock, Wi-Fi and battery status
- Brightness and volume, with sliders on long press

A menu bar icon opens the preferences, the widget manager and the layout customization. Developers can build their own widgets with PockKit. If Pock does not appear, the README says to set the keyboard preference for the Touch Bar to show app controls.

Only a Mac with a Touch Bar can use it. Development has largely stopped: the latest build, 0.9.0, is from September 2021, is marked as a pre-release on GitHub, and the repository has had no commits since late 2022. Expect possible breakage on newer macOS versions.

Downloads come from pock.app or the Homebrew cask. The app sends anonymous diagnostic events through App Center, and the README offers no way to decline other than not using it.
