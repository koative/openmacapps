---
name: "DropKeeper"
summary: "Asks how long each new download should stay, then moves it to the Trash when the time is up."
category: "Utilities"
tags:
  - menu-bar
  - files
  - downloads
  - automation
repository: "https://github.com/direcat/dropkeeper"
website: "https://direcat.github.io/dropkeeper/"
license: "MIT"
licenseUrl: "https://github.com/direcat/dropkeeper/blob/master/LICENSE"
download: "https://github.com/direcat/dropkeeper/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/direcat/dropkeeper"
  - "https://github.com/direcat/dropkeeper/blob/master/LICENSE"
  - "https://github.com/direcat/dropkeeper/releases/latest"
  - "https://direcat.github.io/dropkeeper/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/direcat/dropkeeper/releases/download/v1.2.0/DropKeeper-1.2.0.dmg"
    credit: "DropKeeper contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When a new file lands in Downloads, DropKeeper opens a card under the menu bar icon. You pick how long it stays: 30 minutes, an hour, a day, ten days, or permanently. You can add Desktop or other folders. Older files are left alone. By default, a reminder appears five minutes before expiry and lets you extend, keep, or delete the file now.

Rules match by file type, name pattern, or folder to skip the prompt, while ignore patterns spare files like Office owner files. Duplicate detection flags matching files in the same folder with one-click removal, or deletes them right away in Quiet mode. History keeps your last ten decisions, with a Put back button for trashed files, while Settings shows reclaimed space and the app supports five languages.

It requires macOS 15 or later on Apple Silicon and asks for Downloads access on first launch. The app is not notarized. macOS blocks it until you allow it in Privacy & Security. Installing through the Homebrew cask requires Homebrew 7 or newer and strips the quarantine flag automatically.

No networking code ships in the app, and CI fails if networking APIs appear in the source or binary. File names, contents, and history stay in Application Support on your Mac.
