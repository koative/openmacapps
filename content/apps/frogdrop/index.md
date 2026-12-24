---
name: "FrogDrop"
summary: "Collects clipboard history, a drag-and-drop file shelf, image tools and a Pomodoro timer in the menu bar."
category: "Productivity"
tags:
  - clipboard
  - drag-and-drop
  - pomodoro
  - menu-bar
repository: "https://github.com/sarthak-SyntaxSamurai/FrogDrop"
website: "https://github.com/sarthak-SyntaxSamurai/FrogDrop"
license: "MIT"
licenseUrl: "https://github.com/sarthak-SyntaxSamurai/FrogDrop/blob/main/LICENSE"
download: "https://github.com/sarthak-SyntaxSamurai/FrogDrop/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/sarthak-SyntaxSamurai/FrogDrop"
  - "https://github.com/sarthak-SyntaxSamurai/FrogDrop/blob/main/LICENSE"
  - "https://github.com/sarthak-SyntaxSamurai/FrogDrop/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sarthak-SyntaxSamurai/FrogDrop/releases/download/v2.2.0/FrogDrop.dmg
    credit: FrogDrop contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Wiggle the cursor while dragging a file to summon a floating shelf under your pointer. Press Space for QuickLook, stack files to drag as a batch, merge PDFs or images into one document, or pin folders for quick routing. An animated frog in the menu bar opens the other tools.

FrogDrop keeps a searchable clipboard history with a hover preview and an in-place editor, detecting links, file paths, and color codes. You can pin clips, set expiration times, and ignore copies from 1Password, Bitwarden, KeePassXC, and Apple Keychain. A quick task checklist sits in the same popover.

- Converts PNG and JPG to AVIF or WebP, compresses losslessly, and strips EXIF camera and GPS metadata.
- Extracts text from screenshots and photos using on-device Apple Vision OCR.
- Runs Pomodoro timers with a floating pill over full-screen apps and offline procedural ambient sounds.
- Samples screen pixels with an eyedropper to copy HEX or RGB codes.

It requires macOS 14.0 or later, and building from source needs Xcode Command Line Tools. Because the DMG lacks a paid Apple Developer signature, Gatekeeper warns on manual downloads unless you install via Homebrew or clear quarantine with `xattr -cr`. History stays in `~/Library/Application Support/FrogDrop/history.json`. Network access happens only when you trigger AirDrop, Imgur uploads, TinyURL links, or manual update checks.
