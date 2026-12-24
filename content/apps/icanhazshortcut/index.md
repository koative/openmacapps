---
name: "iCanHazShortcut"
summary: "Binds any terminal command to a keyboard shortcut, with a TOML config and AppleScript control."
category: "Utilities"
tags:
  - keyboard-shortcuts
  - automation
  - keyboard
repository: "https://github.com/deseven/iCanHazShortcut"
website: "https://github.com/deseven/iCanHazShortcut"
license: "Unlicense"
licenseUrl: "https://github.com/deseven/iCanHazShortcut/blob/master/LICENSE"
download: "https://github.com/deseven/iCanHazShortcut/releases"
macos: "13"
arch: both
notarized: true
homebrew: "icanhazshortcut"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/deseven/iCanHazShortcut"
  - "https://github.com/deseven/iCanHazShortcut/blob/master/LICENSE"
  - "https://github.com/deseven/iCanHazShortcut/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/deseven/iCanHazShortcut/releases/download/2.0.1/ichs.dmg"
    credit: "deseven"
    license: "Unlicense; upstream app icon, trademarks retained"
---

Press a key combination to run any command that works in your terminal. The app stores your bindings in a plain TOML file and exposes them to AppleScript so automation can inspect or toggle them.

- List all shortcuts as TSV or JSON with `list` and `listJSON`.
- Enable, disable, toggle, or trigger bindings by key combination, action name, or string ID.
- Edit bindings directly in `~/Library/Application Support/iCanHazShortcut/ichs-config.toml`.
- Roll back mistakes using automatic backups, with up to 30 copies kept in the `backups/` subfolder.
- Migrate an older v1.x INI file from `~/.config/iCanHazShortcut/config.ini` when prompted on upgrade.

Since v2.0.0, shortcut IDs are strings derived from the action and command. They break AppleScripts that still reference numeric v1.x IDs. The app requires macOS 13 or later and installs via Homebrew as `icanhazshortcut`. The download is signed and notarized by Apple.

Development builds from the `master` branch are published separately for testing unreleased changes. To compile it yourself, install the Xcode command line tools and run `./build.sh`, which supports debug, signed release, and test modes.
