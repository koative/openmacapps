---
name: "Vicinae"
summary: "A keyboard launcher with app and file search, clipboard history, snippets and support for Raycast extensions."
category: "Productivity"
tags: ["launcher", "clipboard", "snippets", "extensions", "cross-platform"]
alternativeTo:
  - raycast
  - alfred
  - spotlight
repository: "https://github.com/vicinaehq/vicinae"
website: "https://vicinae.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/vicinaehq/vicinae/blob/main/LICENSE"
download: "https://docs.vicinae.com/install/macos"
macos: "14.4"
arch: apple-silicon
notarized: true
homebrew: "vicinae"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-11-02"
sources: ["https://github.com/vicinaehq/vicinae", "https://github.com/vicinaehq/vicinae/blob/main/LICENSE", "https://docs.vicinae.com/install/macos", "https://github.com/vicinaehq/vicinae/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/vicinaehq/vicinae/blob/main/extra/vicinae.icns", "credit": "Vicinae contributors", "license": "GPL-3.0; upstream project asset, trademarks retained"}]
---

Vicinae is a command palette you summon with a shortcut. It launches apps, searches files, keeps a clipboard history, expands text snippets, picks emoji, does quick calculations and switches between windows and browser tabs, all from one search field.

It can be extended with React and TypeScript extensions that are compatible with the Raycast extension API, and it can install them from both its own store and Raycast's. Raycast-style script commands work as well.

macOS support has been in beta since version 0.23; the project also targets Linux and Windows. The Mac build is a notarized disk image for Apple silicon only and needs macOS 14.4 or later.
