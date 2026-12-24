---
name: "Pesto Clipboard"
summary: "Saves copied text, images, and files in a searchable menu bar history with keyboard-driven quick paste."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - search
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/matthewpick/pesto-clipboard"
website: "https://pestoclipboard.com"
license: "MIT"
licenseUrl: "https://github.com/matthewpick/pesto-clipboard/blob/main/LICENSE"
download: "https://github.com/matthewpick/pesto-clipboard/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/matthewpick/pesto-clipboard"
  - "https://github.com/matthewpick/pesto-clipboard/blob/main/LICENSE"
  - "https://github.com/matthewpick/pesto-clipboard/releases/latest"
  - "https://pestoclipboard.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/matthewpick/pesto-clipboard/main/PestoClipboard/PestoClipboard/Assets.xcassets/AppIcon.appiconset/icon_1024x1024.png"
    credit: "Matthew Pick"
    license: "MIT (repository); upstream app icon, trademarks retained"
---

Press Cmd-Shift-V to pull up a searchable popover of text, images, and files you copied earlier. The menu bar app holds more than 500 items and lets you pick entries with arrow keys or number shortcuts. Press Return to paste the selection, Shift-Return to paste it as plain text, or Delete to remove it.

The app runs outside the macOS App Sandbox and stores your history in an unencrypted Core Data SQLite file under `~/Library/Application Support/PestoClipboard/`. It relies on macOS FileVault for encryption at rest, and you can delete that folder after quitting to clear saved items. macOS 14.0 or later is required.

Clipboard items from password managers such as 1Password and Bitwarden are ignored by default through pasteboard markers, and you can toggle that behavior in Preferences. You can also change the global shortcut and turn on launch at login.

Unlike Paste, Pesto Clipboard is open source under the MIT license. The source repository uses XcodeGen to generate its Xcode project if you prefer to build it yourself.
