---
name: "Shuttle"
summary: "Menu bar shortcut menu whose items and actions are defined in a JSON file in your home folder."
category: "Utilities"
tags:
  - menu-bar
  - launcher
  - shortcuts
repository: "https://github.com/fitztrev/shuttle"
website: "https://fitztrev.github.io/shuttle/"
license: "MIT"
licenseUrl: "https://github.com/fitztrev/shuttle/blob/master/LICENSE"
download: "https://github.com/fitztrev/shuttle/releases"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
maintenance: unmaintained
maintenanceNote: "No release since October 2016 and no commit since March 2019."
sources:
  - "https://github.com/fitztrev/shuttle"
  - "https://github.com/fitztrev/shuttle/blob/master/LICENSE"
  - "https://github.com/fitztrev/shuttle/releases"
  - "https://fitztrev.github.io/shuttle/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/fitztrev/shuttle/releases/download/v1.2.9/Shuttle.zip"
    credit: "Trevor Fitzgerald and Shuttle contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When you run the same commands or SSH targets repeatedly, edit a JSON file in your home folder to turn them into clickable items in the macOS menu bar. Inspired by the Linux applet SSHMenu, Shuttle keeps those shortcuts one click away from the status bar.

The app reads its configuration from that file instead of a built-in settings window, and its documentation lives on the GitHub wiki. The default JSON includes a bash script that writes a command into Terminal without executing it.

- Ships with English as the default language, plus Chinese and Spanish menu translations.
- Supports Terminal tabs and iTerm, with fixes for character escapes and config file edits.
- Leaves out a preferences panel, keyboard hotkeys, update notifications, and cloud hosting API imports, which remain roadmap items.

Shuttle has not seen a release since October 2016, when version 1.2.9 was tested against macOS 10.12.1 beta and iTerm 3.0.10. Its last repository push was in December 2021, and the app lacks a usable code signature, so Gatekeeper blocks first launch until you allow it in System Settings.
