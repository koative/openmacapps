---
name: "FineTerm"
summary: "Connection manager for Terminal.app that lists saved SSH sessions and adds copy-on-select and right-click paste."
category: "Developer tools"
tags:
  - terminal
  - ssh
  - terminal-emulator
repository: "https://github.com/achendev/FineTerm"
website: "https://github.com/achendev/FineTerm"
license: "MIT"
licenseUrl: "https://github.com/achendev/FineTerm/blob/master/LICENSE"
download: "https://github.com/achendev/FineTerm/releases/latest"
macos: "12"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/achendev/FineTerm"
  - "https://github.com/achendev/FineTerm/blob/master/LICENSE"
  - "https://github.com/achendev/FineTerm/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/achendev/FineTerm/releases/download/v0.0.5/FineTerm.dmg"
    credit: "Aleksandr Chendev"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-N inside Terminal.app to pull up your saved SSH, Telnet, or local script commands without leaving the built-in terminal. Picking a host opens it in a new Terminal tab named after the connection, and pressing the shortcut again returns to Terminal if enabled.

- Organize saved connections into foldable folders, reorder them by dragging, search across multiple words, and import or export lists as JSON.
- Drag over text in Terminal to copy it automatically, hold Shift to extend a selection, and right-click to paste.
- Snap the window to the left side of Terminal so it follows moves and resizes and hides when Terminal loses focus.
- Browse clipboard text and image thumbnails with Deep Search, or press Shift-Enter to open an item in VS Code, Sublime Text, or TextEdit.
- Wrap connections with prefix and suffix commands using `$PROFILE_NAME` and `$PROFILE_COMMAND`, and enable system-wide mode to summon the list from any app.

FineTerm requires macOS 12 or later. Because it intercepts mouse and keyboard events and sends Command-V keystrokes to Terminal, you must grant Accessibility access in System Settings and restart the app.

It drives Terminal.app through AppleScript and stores large clipboard items in an AES-GCM encrypted file named `clipboard_blobs.enc`. You can also build the app bundle with Command Line Tools and the included `build.sh` script instead of installing the release DMG. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.
