---
name: "Skim"
summary: "A PDF reader and note-taker for macOS with highlights, notes, snapshots, presentations and LaTeX SyncTeX support."
category: "Productivity"
tags:
  - pdf
  - annotation
  - reading
  - latex
  - native
  - pdf-tools
alternativeTo:
  - pdf-xchange-editor
repository: https://sourceforge.net/p/skim-app/code/HEAD/tree/trunk/
website: https://skim-app.sourceforge.io
license: "BSD-3-Clause"
licenseUrl: https://sourceforge.net/p/skim-app/code/HEAD/tree/trunk/LICENSE
download: https://skim-app.sourceforge.io
macos: "10.13"
homebrew: "skim"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://sourceforge.net/p/skim-app/wiki/FAQ/
  - https://sourceforge.net/p/skim-app/code/HEAD/tree/trunk/
  - https://sourceforge.net/p/skim-app/code/HEAD/tree/trunk/LICENSE
  - https://skim-app.sourceforge.io
  - https://sourceforge.net/projects/skim-app/files/Skim/
assets:
  - path: ./assets/icon.png
    source: https://sourceforge.net/projects/skim-app/files/Skim/Skim-1.7.17/Skim-1.7.17.dmg/download
    credit: "Skim contributors"
    license: "BSD-3-Clause; upstream project asset, trademarks retained"
---

Read a paper in Skim, drag over the lines that matter, and every highlight, underline and note lands in a side panel you can search and jump through. Snapshots keep a figure or table open in its own small window while you read on.

One thing to know before you share a file: Skim does not write notes into the PDF. It keeps them in the file's extended attributes, so they disappear when you email the document or sync it with Git or Dropbox. The File menu can save an archived copy that keeps them, and notes also export as text. PDF-XChange Editor, a Windows program, covers far more editing work; Skim leaves the page content alone.

- A reading bar and a magnifier help you focus on dense pages.
- Hovering over an internal link previews its target.
- Full-screen mode and built-in transitions turn a PDF into a presentation.
- SyncTeX and PDFSync connect the PDF to its LaTeX source in your editor.
- AppleScript, BibDesk and Spotlight can all reach your notes.

Skim runs on macOS 10.13 or later, and an older build is offered for macOS 10.12. Downloads come from SourceForge. The code is under a BSD license.
