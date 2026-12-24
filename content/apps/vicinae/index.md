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
verified: "2026-12-24"
sources: ["https://github.com/vicinaehq/vicinae", "https://github.com/vicinaehq/vicinae/blob/main/LICENSE", "https://docs.vicinae.com/install/macos", "https://github.com/vicinaehq/vicinae/releases", "https://vicinae.com", "https://docs.vicinae.com/telemetry", "https://docs.vicinae.com/ai", "https://github.com/vicinaehq/vicinae/releases/tag/v0.31.0"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/vicinaehq/vicinae/blob/main/extra/vicinae.icns", "credit": "Vicinae contributors", "license": "GPL-3.0; upstream project asset, trademarks retained"}]
---

Press a shortcut, type a few letters, and Vicinae opens the app, finds the file or pastes the earlier clipboard entry you were after. One search field covers the everyday jobs:

- Clipboard history with text, images, links and files
- File search with previews, and text snippets that expand as you type
- A calculator with unit and currency conversion, plus an emoji picker
- Switching between open windows and browser tabs
- Dictation, Markdown notes stored as local files, and AI chat

Extensions are written in TypeScript and React against an API compatible with Raycast. You can install them from the Vicinae store or from Raycast's store inside the app, and existing Raycast script commands run as well. That makes it an open-source choice for Raycast users who do not want to give up their extensions.

AI features run on models you configure, either cloud APIs, your own server or agents such as Claude Code. Cloud providers receive what you send them. Vicinae also sends basic system information to its own servers once a day, tied to an installation ID. This telemetry is on by default and can be switched off in the general settings.

The Mac version is still labelled beta, and the project also targets Linux and Windows. It is a notarized disk image for Apple silicon only, requiring macOS 14.4 or later. Intel Macs are not supported. If you install with Homebrew, updates come through `brew`.
