---
name: "encore"
summary: "Keeps a searchable visual history of everything you copy, with snippets, collections, OCR and a paste queue."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - snippets
  - ocr
  - mcp
  - menu-bar
alternativeTo: ["paste"]
repository: "https://github.com/Kamasoutra/encore"
website: "https://github.com/Kamasoutra/encore"
license: "MIT"
licenseUrl: "https://github.com/Kamasoutra/encore/blob/main/LICENSE"
download: "https://github.com/Kamasoutra/encore/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "kamasoutra/tap/encore"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Kamasoutra/encore"
  - "https://github.com/Kamasoutra/encore/blob/main/LICENSE"
  - "https://github.com/Kamasoutra/encore/releases/latest"
  - "https://github.com/Kamasoutra/homebrew-tap"
  - "https://pasteapp.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Kamasoutra/encore/blob/main/assets/icon.png
    credit: encore contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

encore remembers what you copy. Press Shift-Command-V wherever you type and a shelf of cards slides up from the bottom of the screen, newest first; pick one and press Return to paste it in place. Each card previews its contents: the text, an image, a PDF page, a color swatch or highlighted code, along with the app it came from.

Press the up arrow and the shelf grows into a library grouped by day, with filters by type, app and date. Search also finds text inside images.

- Command-S turns a card into a snippet with a name, a code language and tags, and placeholders ask for values before pasting.
- Favorites and collections keep items for good, while retention rules clear large items by size and type.
- A paste queue pastes several items in order, one Command-V at a time.
- Password managers can be excluded, and copies marked confidential are skipped.
- Two Macs on the same network pair with a 6-digit code to browse each other's recent copies and sync snippets, with no cloud service.
- An optional MCP server lets an assistant search the history and save snippets.

Paste also keeps a visual history and pinboards, but syncs through iCloud. encore stays on the Mac, or on your other Macs over the local network. Its windows are hidden from screen sharing and recordings. It requires macOS 12 or later on Apple silicon or Intel, in 30 languages. It is not notarized, so the first launch needs Open Anyway in Privacy and Security settings.
