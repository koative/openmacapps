---
name: "WolfClip"
summary: "Win+V style clipboard history for macOS: pick an earlier copy and it is pasted where you were typing."
category: "Utilities"
tags:
  - clipboard
  - menu-bar
  - keyboard-shortcuts
alternativeTo:
  - paste
repository: "https://github.com/RakushkaTOP/wolfclip"
website: "https://rakushkatop.github.io/wolfclip/"
license: "Apache-2.0"
licenseUrl: "https://github.com/RakushkaTOP/wolfclip/blob/main/LICENSE"
download: "https://github.com/RakushkaTOP/wolfclip/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/RakushkaTOP/wolfclip"
  - "https://github.com/RakushkaTOP/wolfclip/blob/main/LICENSE"
  - "https://github.com/RakushkaTOP/wolfclip/releases"
  - "https://rakushkatop.github.io/wolfclip/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/RakushkaTOP/wolfclip/main/macos/Resources/AppIcon.icns"
    credit: "RakushkaTOP"
    license: "Apache-2.0; upstream app icon (converted from .icns, resized), trademarks retained"
---

When you copy several snippets in a row and need an earlier one back, hit ⇧⌘V to open your clipboard history and paste it straight where your cursor is. Unlike Paste, which is closed source, WolfClip is open source under Apache 2.0 and runs on both macOS and Linux.

- Stores text, links, colors, code, images, and files, showing color swatches and screenshot thumbnails.
- Type to search, press Tab through filters, or use ⌘1 through ⌘9 to paste one of the first nine items.
- Pins addresses and templates so they never expire.
- Skips passwords marked secret by password managers via `org.nspasteboard` concealed and transient markers.
- Press ⇧↵ to paste plain text, ⌘C to copy only, or pause recording from the menu.

WolfClip requires macOS 14 or later. It needs Accessibility permission to send ⌘V and open near the text caret; without it, picks are only copied. Because the app is ad-hoc signed and not notarized, manual downloads need Open Anyway in Privacy & Security or `xattr`.

The default shortcut replaces Paste and Match Style in apps that use it, though you can rebind it in Settings. History stays locally in `~/Library/Application Support/WolfClip`, and the only network request on macOS is the update check against GitHub Releases at launch and every 6 hours. Updates install themselves unless turned off in Settings.
