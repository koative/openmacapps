---
name: "Batch Clipboard"
summary: "Menu bar utility that copies several items as one batch and pastes them back in the same order."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - menu-bar
repository: "https://github.com/jpmhouston/Batch-Clipboard"
website: "https://batchclipboard.bananameter.lol"
license: "MIT"
licenseUrl: "https://github.com/jpmhouston/Batch-Clipboard/blob/main/LICENSE"
download: "https://github.com/jpmhouston/Batch-Clipboard/releases"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jpmhouston/Batch-Clipboard"
  - "https://github.com/jpmhouston/Batch-Clipboard/blob/main/LICENSE"
  - "https://github.com/jpmhouston/Batch-Clipboard/releases/tag/2.3"
  - "https://batchclipboard.bananameter.lol"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jpmhouston/Batch-Clipboard/main/Source/App/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Bananameter Labs"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Control-Command-C several times in a source document to collect a batch of items, then press Control-Command-V in your target document to paste them back in the same order. Batch Clipboard does that single job rather than keeping a full clipboard history. Hold Option while opening its menu to start a batch with whatever is already on the clipboard.

If you hide the menu bar icon, you can show the app in the Dock and app switcher instead. Clicking the Dock icon can start a batch. Switching to the app brings the menu bar icon back. Keyboard shortcuts have their own settings tab, while suppressed alert resets and debug logging live in Advanced Settings, and login-item setup appears on an Intro window page.

The app runs on both Intel and Apple silicon Macs. It targets macOS 10.15 Catalina or later. Testing on older versions is limited, and the interface is English only with no macOS 26 Tahoe UI updates yet.

The free GitHub build includes update and beta notifications through Sparkle, and Homebrew requires the custom `jpmhouston/bananameterlabs` tap. The Mac App Store edition matches the core features and adds an optional in-app purchase for saved batches with repeating paste. If you build from source, the output is unsigned, and you should leave automatic Sparkle updates off.
