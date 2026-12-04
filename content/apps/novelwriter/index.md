---
name: "novelWriter"
summary: "Writes a novel as many small plain-text documents in a project tree, with linked notes, a story outline and manuscript builds."
category: "Writing"
tags:
  - writing
  - novel-writing
  - outliner
  - plain-text
  - cross-platform
alternativeTo: ["scrivener"]
repository: "https://github.com/saga-soft/novelWriter"
website: "https://novelwriter.io"
license: "GPL-3.0"
licenseUrl: "https://github.com/saga-soft/novelWriter/blob/main/LICENSE.md"
download: "https://novelwriter.io/"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/saga-soft/novelWriter"
  - "https://github.com/saga-soft/novelWriter/blob/main/LICENSE.md"
  - "https://github.com/saga-soft/novelWriter/releases/tag/v26.3"
  - "https://novelwriter.io/"
  - "https://novelwriter.io/features.html"
  - "https://novelwriter.io/download/install_mac.html"
  - "https://www.literatureandlatte.com/scrivener/overview"
assets:
  - path: ./assets/icon.png
    source: https://github.com/saga-soft/novelWriter/releases/download/v26.3/novelwriter-26.3-aarch64.dmg
    credit: novelWriter contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

novelWriter splits a book into as many small documents as you like, one per chapter or scene, and keeps them in a project tree you reorder by dragging. Notes on characters, places and plot sit in their own folders beside the novel. A tag at the top of a note and a reference in a scene link the two, and clicking the reference in the viewer opens the note.

Text is plain and readable on disk. Headings, emphasis and comments use a small Markdown-like syntax, and synopsis lines describe each scene. That makes a project easy to keep in Git or a sync folder.

- The Novel View lists the book by chapter and scene headings instead of by file.
- The Story View shows every chapter and scene with its synopsis and the notes it references, in columns you choose.
- Build Manuscript assembles the documents into one file: the full manuscript, an outline draft or a collection of notes.
- Builds save as Open Document, Word, PDF, HTML or Markdown, or go straight to the printer.

Scrivener gathers research, outlines and a compiler in one window too, and it can hold PDFs and images next to the draft. novelWriter keeps everything as text files, so research beyond your own notes stays in other apps.

The macOS disk image is for Apple silicon only and needs macOS 15 or later. It is signed and notarized. On Intel Macs or older systems you can install the Python package from PyPI instead. The app uses Python and Qt 6.
