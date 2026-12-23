---
name: "Blankly"
summary: "Creates a new file or folder in the current Finder window from a shortcut or the right-click menu."
category: "Utilities"
tags:
  - finder
  - files
  - templates
  - menu-bar
  - productivity
repository: "https://github.com/Guf-Hub/blankly"
website: "https://guf-hub.github.io/blankly/"
license: "MIT"
licenseUrl: "https://github.com/Guf-Hub/blankly/blob/main/LICENSE"
download: "https://github.com/Guf-Hub/blankly/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
homebrew: guf-hub/tap/blankly
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Guf-Hub/blankly"
  - "https://github.com/Guf-Hub/blankly/blob/main/LICENSE"
  - "https://github.com/Guf-Hub/blankly/releases/tag/v1.6.1"
  - "https://guf-hub.github.io/blankly/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Guf-Hub/blankly/blob/main/docs/icon.png
    credit: Blankly contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Blankly adds the missing New File command to the Mac. Press Control+Option+N, pick a format, type a name and press Return. The file lands in the folder open in Finder, or on the Desktop when another app is in front.

- Formats range from plain text, Markdown and CSV to Word, Excel, PowerPoint, Pages, Numbers and Keynote. Office and iWork files are real empty documents that open without a warning.
- Only formats that an app on your Mac can open are offered. You can hide some, reorder the rest and give one its own shortcut.
- Anything placed in the Templates folder appears in the menu and is copied, including whole folders and names that start with a dot.
- Template text can contain the date, the time and the file name.
- The clipboard can be saved as a new file.

A Finder extension adds the same list to the right-click menu and as a toolbar button. You enable it once in System Settings. macOS puts such items at the bottom of the menu, and inside iCloud Drive it does not show them, so the shortcut or the toolbar button is the way there.

Blankly asks for permission to control Finder, which it needs to learn which folder is open. Renaming directly in Finder is optional and requires Accessibility. Once a day it looks for an update on GitHub, and that can be turned off.

Version 1.6.1 is a universal build for Apple silicon and Intel with macOS 13 or later. It is ad-hoc signed and not notarized, so the first launch has to be approved.
