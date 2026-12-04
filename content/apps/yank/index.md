---
name: "Yank"
summary: "Keeps a searchable history of copied text, links and images, reads text in images, and syncs to an iPhone through iCloud."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - menu-bar
  - ocr
  - iphone
  - sync
alternativeTo: ["paste"]
repository: "https://github.com/koksalmehmet/yank"
website: "https://getyank.vercel.app/"
license: "MIT"
licenseUrl: "https://github.com/koksalmehmet/yank/blob/main/LICENSE"
download: "https://github.com/koksalmehmet/yank/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "koksalmehmet/tap/yank"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/koksalmehmet/yank"
  - "https://github.com/koksalmehmet/yank/blob/main/LICENSE"
  - "https://github.com/koksalmehmet/yank/releases/tag/v1.5.0"
  - "https://github.com/koksalmehmet/homebrew-tap/blob/main/Casks/yank.rb"
  - "https://pasteapp.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/koksalmehmet/yank/blob/main/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: Yank contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Yank records what you copy and brings it back with Shift-Command-V. A compact picker opens over the current app. Arrow to a clip and press Return to paste it, or press Command and a number for one of the first nine. A larger history window shows the same clips as a list, grid, masonry, gallery or split view.

It keeps plain and rich text, links, images and screenshots. Apple's Vision framework reads the text inside images, so a screenshot turns up when you search for a word in it. Clips can be pinned, bookmarked and given colored tags, and a search with `#` filters by tag. A Paste Sequence collects several copies and pastes them back one at a time.

Like Paste, Yank follows your clipboard to an iPhone. Sync runs through your own iCloud private database, and the iPhone app with its keyboard is on the App Store. Known password managers are skipped by default. On macOS 26, optional Apple Intelligence features suggest tags and rewrite a clip before pasting, on the device.

Yank grew out of Buffer, another open-source clipboard app. It needs macOS 14 or later and is a universal build. Version 1.5.0 is signed and notarized, and the developer's Homebrew tap installs it.
