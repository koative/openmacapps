---
name: "Blackout"
summary: "Hides the MacBook Pro Touch Bar behind a black screen while keeping Apple's native controls."
category: "Utilities"
tags:
  - touch-bar
  - display
  - privacy
repository: "https://github.com/norgera/Blackout"
website: "https://norgera.github.io/blackout/"
license: "MIT"
licenseUrl: "https://github.com/norgera/Blackout/blob/main/LICENSE"
download: "https://github.com/norgera/Blackout/releases"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/norgera/Blackout"
  - "https://github.com/norgera/Blackout/blob/main/LICENSE"
  - "https://github.com/norgera/Blackout/releases"
  - "https://norgera.github.io/blackout/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/norgera/Blackout/main/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png"
    credit: "Nathan Orgera"
    license: "MIT; upstream app icon, trademarks retained"
---

When a lit Touch Bar distracts you, Blackout covers the strip in black while leaving Apple's Control Strip and app controls intact. Dismissing it restores the original bar because it uses Apple's Touch Bar system instead of replacing those controls.

You can start Blackout at login without opening Settings. Choose separately whether to show a Touch Bar button, a menu bar icon, or a Dock icon.

- Toggle from the Touch Bar, menu bar, Settings, or a double-press shortcut.
- Pick any key, including modifier keys, and tune the double-press timing.
- Require a second toggle so a stray Touch Bar tap leaves the bar dark.
- Control the keyboard backlight and restore its previous brightness afterward.

It requires a MacBook Pro with a Touch Bar set to App Controls and Show Control Strip enabled. The shortcut uses Input Monitoring permission. The build is unsigned and unnotarized, so allow it under Privacy & Security or run `xattr -cr /Applications/Blackout.app`. Update checks run manually from Settings against GitHub.
