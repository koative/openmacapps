---
name: "PageFlow"
summary: "Reads PDFs and EPUB books and edits Markdown notes in the same tabs, with annotations, page editing and live preview."
category: "Productivity"
tags:
  - pdf
  - markdown-editor
  - ebook-reader
  - markdown
  - reading
  - annotation
repository: "https://github.com/pinchen147/PageFlow"
website: "https://pageflow.pinchen.me/"
license: "Apache-2.0"
licenseUrl: "https://github.com/pinchen147/PageFlow/blob/main/LICENSE"
download: "https://github.com/pinchen147/PageFlow/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/pinchen147/PageFlow"
  - "https://github.com/pinchen147/PageFlow/blob/main/LICENSE"
  - "https://github.com/pinchen147/PageFlow/releases/tag/v3.0"
  - "https://pageflow.pinchen.me/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/pinchen147/PageFlow/blob/main/PageFlow/Assets.xcassets/AppIcon.appiconset/icon_1024.png
    credit: "PageFlow contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

PageFlow opens PDFs, EPUB books and Markdown notes in the same tabs and windows. It is built with SwiftUI and AppKit, using PDFKit for PDFs and TextKit for text, with no web view. Its tools stay hidden until you reach for them.

In PDFs you highlight, underline and comment in your own colours, and the annotations are written into the file. Pages can be rotated, reordered, duplicated, deleted or inserted from another PDF, and every change can be undone. A page, a section or a whole document can be copied out as Markdown.

Markdown notes render as you type, showing the markup only where you are editing. Tables are edited as tables, headings fold, and LaTeX math, Mermaid diagrams and code in about 190 languages all display. Comments are saved inside the `.md` file, and wiki-links open the note, PDF or book they name.

EPUB books use the same page layouts as PDFs, with highlights and notes, footnotes that open in place and read-aloud with the Mac's voices. Right-to-left text and vertical Chinese and Japanese are supported. PageFlow has no analytics, no account and makes no network requests of its own, so there is no updater either. Version 3.0 is a universal build for macOS 15 or later and is notarized.
