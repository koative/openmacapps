---
name: "HoldMac"
summary: "Shows a temporary floating shelf during Finder drags so you can gather files before copying or moving them."
category: "Utilities"
tags:
  - drag-and-drop
  - finder
  - menu-bar
repository: "https://github.com/Funnyrz/HoldMac"
website: "https://github.com/Funnyrz/HoldMac"
license: "MIT"
licenseUrl: "https://github.com/Funnyrz/HoldMac/blob/main/LICENSE"
download: "https://github.com/Funnyrz/HoldMac/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Funnyrz/HoldMac"
  - "https://github.com/Funnyrz/HoldMac/blob/main/LICENSE"
  - "https://github.com/Funnyrz/HoldMac/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Funnyrz/HoldMac/releases/download/v1.0/HoldMac-1.0.dmg"
    credit: "HoldMac contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Start dragging files in Finder and HoldMac opens a floating shelf near the top of the screen. Drop items there, switch to another folder, and drag them back out.

- Stores temporary file URLs in memory without duplicating file contents.
- Appears on the active display without adding a Dock icon.
- Supports drag or shake triggers, a global shortcut, auto-hide delay, and sensitivity settings.
- Keeps copied items and removes moved ones, letting Finder decide the final copy or move.
- Provides English and Simplified Chinese interfaces.

HoldMac requires macOS 14 or later. The release notes instruct you to clear Gatekeeper's quarantine attribute with `xattr -dr com.apple.quarantine "/Applications/文件中转桶.app"` after installation. Because macOS has no public API for Finder file drags, the app triggers on mouse drags while Finder is frontmost. That avoids Accessibility permission prompts, though non-file drags can occasionally open the shelf.

Everything stays in memory for the session; HoldMac uploads nothing, copies no file data, and needs no server.
