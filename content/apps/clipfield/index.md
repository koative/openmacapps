---
name: "Clipfield"
summary: "Menu bar clipboard manager with searchable history, a Shift-Command-V picker and optional encryption at rest."
category: "Utilities"
tags:
  - clipboard-manager
  - clipboard
  - keyboard-shortcuts
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/jolleyDesign/clipfield"
website: "https://github.com/jolleyDesign/clipfield"
license: "MIT"
licenseUrl: "https://github.com/jolleyDesign/clipfield/blob/main/LICENSE"
download: "https://github.com/jolleyDesign/clipfield/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jolleyDesign/clipfield"
  - "https://github.com/jolleyDesign/clipfield/blob/main/LICENSE"
  - "https://github.com/jolleyDesign/clipfield/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/jolleyDesign/clipfield/releases/download/v0.1.0/Clipfield.dmg"
    credit: "Alex Jolley"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Shift-Command-V over any app to open a searchable clipboard picker and paste directly where you were typing. Clipfield lives in the menu bar and tracks text, styled text, images, files, and links. It tags entries on your Mac as emails, links, phone numbers, dates, colors, or code, and lets you filter search by type. You can pin items, organize folders, paste several entries as a stack, and store snippets with `{{placeholder}}` fields.

Clipfield runs only on Apple silicon Macs with macOS 14 or later. The global shortcut needs no permission. Auto-paste requires Accessibility permission. Until you grant it, choosing an item copies it to the clipboard so you can press Command-V yourself.

Entries marked private by password managers are ignored, and you can exclude specific apps in Settings. Optional encryption at rest seals clip and snippet contents with AES-GCM using a 256-bit key in the macOS Keychain. Metadata such as timestamps, source app, tags, and a content hash stays unencrypted so search and deduplication continue to work. That key is device-local and never syncs across Macs.

As an open-source alternative to Paste under the MIT License, Clipfield keeps your history on the Mac. The developer says nothing leaves your machine and asks contributors to avoid network code, analytics, and telemetry, and the release DMG is signed with a Developer ID and notarized.
