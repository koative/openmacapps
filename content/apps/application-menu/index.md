---
name: "Application Menu"
summary: "Lists your installed apps in a menu bar menu, so you can open one without Launchpad or Finder."
category: "Utilities"
tags:
  - launcher
  - menu-bar
repository: https://github.com/barseghyanartur/app-menu
website: https://github.com/barseghyanartur/app-menu
license: "MIT"
licenseUrl: https://github.com/barseghyanartur/app-menu/blob/main/LICENSE
download: https://github.com/barseghyanartur/app-menu/releases
macos: "13"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources: ["https://github.com/barseghyanartur/app-menu", "https://github.com/barseghyanartur/app-menu/blob/main/LICENSE", "https://raw.githubusercontent.com/barseghyanartur/app-menu/main/README.rst", "https://github.com/barseghyanartur/app-menu/releases", "https://github.com/barseghyanartur/app-menu/releases/tag/0.3"]
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/barseghyanartur/app-menu/main/ApplicationMenu/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Tabler Icons (via Application Menu)"
    license: "MIT; Tabler Icons artwork used as the Application Menu icon, as credited in the upstream README"
---

Click Application Menu in the macOS menu bar to pick an installed app and launch it without opening Launchpad or Finder.

Apps in `~/Applications` inside your home folder are left out by default because Application Menu starts without access to that directory. Grant access to the folder in the app's Settings, then choose Refresh from the menu to add those apps to the list.

It supports macOS 13 Ventura, macOS 14 Sonoma, macOS 15 Sequoia, and macOS 26 Tahoe on both Apple silicon and Intel Macs. Homebrew is the recommended install method, using the `barseghyanartur/app-menu-tap` tap and the `app-menu` cask; a standalone disk image is also available on GitHub Releases.

Application Menu is released under the MIT license, and its icon comes from the MIT-licensed Tabler Icons set. General bugs go to the GitHub issue tracker, while security reports go directly to the author by email.
