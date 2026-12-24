---
name: "Viz"
summary: "Captures text, QR codes, barcodes and colours from a screen snippet and copies the result to the clipboard."
category: "Utilities"
tags:
  - ocr
  - screenshots
  - color
repository: "https://github.com/alienator88/Viz"
website: "https://github.com/alienator88/Viz"
license: "Apache-2.0 WITH Commons-Clause"
sourceAvailability: "source-available"
licenseNotes: "Viz is licensed under Apache 2.0 with the Commons Clause. The Commons Clause bars selling Viz, or a product or service whose value comes substantially from it, for a fee or other consideration. Everything else in Apache 2.0 applies, so the source can be used, changed and shared for other purposes."
licenseUrl: "https://github.com/alienator88/Viz/blob/main/LICENSE.md"
download: "https://github.com/alienator88/Viz/releases"
macos: "13"
arch: both
notarized: true
homebrew: "viz"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "Development on hold; no release since October 2025 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/alienator88/Viz"
  - "https://github.com/alienator88/Viz/blob/main/LICENSE.md"
  - "https://github.com/alienator88/Viz/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/alienator88/Viz/releases/download/2.3.3/Viz.dmg"
    credit: "alienator88, Viz author"
    license: "Apache-2.0 WITH Commons-Clause; upstream app icon, trademarks retained"
---

Select any region of your screen to grab text from images or videos, decode QR codes and barcodes, or pick a color straight to your clipboard. Using Apple's Vision framework, Viz lets you balance extraction speed against accuracy and limit recognition to a chosen language. You can toggle line breaks, show the result in a floating window that auto-hides, or turn on Append mode to collect several snippets on the clipboard at once.

Customizable hotkeys trigger the main actions, and an optional launch-at-login setting keeps the tool ready. For automation, you can run a shell command after each capture with the recognized text passed through the `[ocr]` token. Captures are saved in a history that persists across restarts.

Viz requires macOS 13 or later, and release builds ship for both Intel and Apple silicon Macs. You can also install it with `brew install viz`. It uses Apache 2.0 with the Commons Clause, so it is source-available rather than open source: you can read and modify the source, but any monetization of Viz or modified versions is prohibited. Releases are signed with a Developer ID and notarized.

Development is on hold indefinitely. The developer explains they no longer have time or a personal Mac to build, test, or ship updates, so issues, pull requests, and releases are paused. For network activity, enabling history sync writes captures to iCloud Drive, and the built-in auto-updater fetches release notes and binaries from GitHub Releases.
