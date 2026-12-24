---
name: "ClipStack"
summary: "Clipboard history for the Mac: search copied items, pin the ones you reuse and paste them from the keyboard."
category: "Productivity"
tags:
  - clipboard
  - menu-bar
  - keyboard-shortcuts
  - search
alternativeTo:
  - paste
repository: "https://github.com/chiranjeebhub/ClipStack"
website: "https://clipstack.chiranjeeb.dev"
license: "MIT"
licenseUrl: "https://github.com/chiranjeebhub/ClipStack/blob/main/LICENSE"
download: "https://github.com/chiranjeebhub/ClipStack/releases"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/chiranjeebhub/ClipStack"
  - "https://github.com/chiranjeebhub/ClipStack/blob/main/LICENSE"
  - "https://github.com/chiranjeebhub/ClipStack/releases"
  - "https://clipstack.chiranjeeb.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chiranjeebhub/ClipStack/blob/main/docs/images/icon.png
    credit: ClipStack contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Search what you copied earlier and paste it back into your current app with Shift-Command-V. ClipStack opens a floating panel without taking focus from the window underneath, records each item's source app, and lets you set a custom shortcut.

- Filter history by Text, Links, Images, Files or Pinned, with previews for code, links, images, files and colors.
- Read text inside copied images on your Mac, so screenshots turn up in search.
- Paste plain text with Option-Return, edit text with Command-E, or trigger top rows using Command-1 through Command-9.
- Pin entries with Command-P so history limits never drop them, and paste pinned items from the menu bar menu with Option-1 through Option-9.
- Pause recording from the menu bar or list apps whose copies should never be saved.

Requires macOS 14 or later. The direct download is signed with a Developer ID, notarized by Apple, and updates itself. The Mac App Store build is in review and cannot type Command-V for you; there, picking an item only copies it. Direct and Homebrew builds paste automatically once you grant Accessibility permission. All editions share history and settings, so install only one.

History stays on your Mac with no account and no analytics, and concealed or transient password-manager copies are skipped. Optional iCloud sync is off by default and uses your own private iCloud database. Compared with Paste, ClipStack is MIT-licensed open source.
