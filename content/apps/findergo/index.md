---
name: "FinderGo"
summary: "Finder Sync extension and toolbar app that opens Terminal, iTerm or Hyper from Finder."
category: "Utilities"
tags:
  - finder
  - terminal
  - menu-bar
repository: "https://github.com/onmyway133/FinderGo"
website: "https://github.com/onmyway133/FinderGo"
license: "MIT"
licenseUrl: "https://github.com/onmyway133/FinderGo/blob/master/LICENSE.md"
download: "https://github.com/onmyway133/FinderGo/releases/latest"
macos: "10.12"
arch: intel
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/onmyway133/FinderGo"
  - "https://github.com/onmyway133/FinderGo/blob/master/LICENSE.md"
  - "https://github.com/onmyway133/FinderGo/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/onmyway133/FinderGo/blob/master/FinderGo/Assets.xcassets/AppIcon.appiconset/icon_512@2x.png"
    credit: "Khoa Pham"
    license: "MIT; upstream app icon, trademarks retained"
maintenance: "unmaintained"
maintenanceNote: "No release since October 2018 and no commit since November 2023, as of 6 November 2026."
---

You open Terminal, iTerm, or Hyper at your current Finder folder with a click from the toolbar or Finder menu. FinderGo ships as both a standalone app and a Finder Sync extension.

- Cmd+Drag the app icon onto the Finder toolbar after choosing Customize Toolbar.
- Use Terminal, iTerm, or Hyper in the extension; the standalone app supports iTerm only for now.
- Set the default terminal with `defaults write com.onmyway133.FinderGo terminal` followed by the app name.
- Copy sandbox scripts to `/Library/Application Scripts/com.onmyway133.FinderGo.FinderSyncExtension` using the project's `install.sh` script.

The README lists macOS 10.12 support. After copying the scripts, turn on FinderGo under Extensions, then Finder in System Preferences. Because the app is not distributed through the App Store, macOS requires you to right-click and choose Open on first launch. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.

The latest release dates from October 2018, with the last repository push in November 2023. Inspect `install.sh` before running the README's `curl` command that pipes directly to `sh`.
