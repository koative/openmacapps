---
name: "Floe"
summary: "Opens with a hotkey to search apps, commands, files and settings, and runs Raycast extensions unmodified."
category: "Productivity"
tags:
  - launcher
  - keyboard-shortcuts
  - snippets
  - clipboard
  - extensions
  - search
alternativeTo:
  - raycast
  - alfred
  - spotlight
repository: "https://github.com/thaw-app/Floe"
website: "https://www.getthaw.app/floe"
license: "AGPL-3.0"
licenseUrl: "https://github.com/thaw-app/Floe/blob/development/LICENSE"
download: "https://github.com/thaw-app/Floe/releases/latest"
homebrew: "floe"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/thaw-app/Floe"
  - "https://github.com/thaw-app/Floe/blob/development/LICENSE"
  - "https://github.com/thaw-app/Floe/releases/tag/0.6.1"
  - "https://www.getthaw.app/floe"
  - "https://www.raycast.com/pro"
  - "https://www.alfredapp.com/powerpack/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/thaw-app/Floe/releases/download/0.6.1/Floe.dmg
    credit: Thaw contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Floe opens a search field when you press its hotkey. Type a few letters to launch an app, run a command, open a quicklink or jump to a System Settings pane, then press Return.

- Raycast extensions run in Floe without changes.
- Snippets, an emoji picker, file search, a calculator and a clipboard history are built in.
- Any command can get an alias, its own hotkey or a place among your favourites.
- Shortcuts from Apple's Shortcuts app run by name, and the menu bar and the front app's menus are reachable from the keyboard.
- Terminal, editor and browser actions hand off to the apps you already use.

You pick which AI model answers questions, and it can be a local one on your Mac. With iCloud sync switched on, aliases, hotkeys, favourites, snippets and quicklinks match on every Mac you use. Passwords sync through iCloud Keychain behind a separate switch.

Raycast is the closest comparison, since Floe reuses its extension format. Raycast keeps AI and cloud sync behind a paid plan and needs an account for them. Floe has no subscription or account, and its iCloud sync runs through your own Apple account. Alfred users will find the same launcher, snippets and clipboard history, without Alfred's paid Powerpack.

Floe needs macOS 26 or later. Version 0.6.1 is a universal app for Apple silicon and Intel, and the download is notarized. It comes from the team behind the Thaw menu bar manager.
