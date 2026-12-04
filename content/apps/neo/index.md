---
name: "NEO"
summary: "Writes books chapter by chapter on a plain page, with a bookshelf library, index-card outline and EPUB, Word and PDF export."
category: "Writing"
tags:
  - writing
  - novel-writing
  - distraction-free
  - epub
  - cross-platform
alternativeTo: ["scrivener"]
repository: "https://github.com/hughhowey/neo"
website: "https://github.com/hughhowey/neo"
license: "MIT"
licenseUrl: "https://github.com/hughhowey/neo/blob/main/LICENSE"
download: "https://github.com/hughhowey/neo/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hughhowey/neo"
  - "https://github.com/hughhowey/neo/blob/main/LICENSE"
  - "https://github.com/hughhowey/neo/releases/tag/v2.0.0"
  - "https://github.com/hughhowey/neo/blob/main/README.md"
  - "https://www.literatureandlatte.com/scrivener/overview"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hughhowey/neo/releases/download/v2.0.0/NEO-2.0.0-arm64.dmg
    credit: Hugh Howey and NEO contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NEO opens each book as a single page that grows chapter by chapter. Press Return once for a new paragraph, twice for a `***` scene break and three times for a new chapter. Chapters number themselves, and a right-click turns the first or last one into a prologue or epilogue.

Your books sit on shelves in a library window, with word-goal progress bars on their covers. Each book is a folder in `~/Documents/NEO Library`, with chapters stored as HTML and metadata as JSON, so other editors can open them.

- The Outline tab lays out chapters and scenes as index cards. Dragging a card moves its text with it.
- Placeholders mark a missing name or fact with a sticky note, and the side panels list every one still open.
- The Darlings tab keeps cut passages and can put them back where they came from.
- Several books on a shelf can be bound into one omnibus with front and back matter.
- Scripts in screenplay format live on the same shelves and export to PDF, Fountain or Final Draft.

Export covers EPUB 3 with a table of contents, Word, PDF with bookmarks, HTML, Markdown and plain text. NEO imports Word, text and Markdown manuscripts and detects their chapters. AI cover art is optional and needs your own OpenAI API key.

Scrivener also outlines on index cards and compiles to Word, PDF and ebook formats, but it adds a binder for research files. NEO has no research folder; it keeps notes and cut text inside the book.

The release has separate Apple silicon and Intel disk images. Both need macOS 12 or later and are notarized. NEO is an Electron app.
