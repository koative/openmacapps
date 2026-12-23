---
name: "Xournal++"
summary: "Takes handwritten notes and drawings with a pen tablet and annotates PDF documents."
category: "Writing"
tags: ["handwriting", "pdf", "annotation", "note-taking", "pdf-tools"]
alternativeTo:
  - pdf-xchange-editor
  - onenote
  - goodnotes
repository: "https://github.com/xournalpp/xournalpp"
website: "https://xournalpp.github.io/"
license: "GPL-2.0"
licenseUrl: "https://github.com/xournalpp/xournalpp/blob/master/LICENSE"
download: "https://github.com/xournalpp/xournalpp/releases"
macos: "10.15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-11-08"
screenshots: []
sources: ["https://github.com/xournalpp/xournalpp", "https://github.com/xournalpp/xournalpp/blob/master/LICENSE", "https://github.com/xournalpp/xournalpp/blob/master/README.md", "https://github.com/xournalpp/xournalpp/releases", "https://github.com/xournalpp/xournalpp/releases/tag/v1.3.8", "https://xournalpp.github.io/", "https://xournalpp.github.io/installation/macos/", "https://www.pdf-xchange.com/product/pdf-xchange-editor", "https://www.pdf-xchange.com/product/pdf-xchange-editor/system-requirements"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/xournalpp/xournalpp/master/mac-setup/icon/xournalpp.icns", "credit": "Xournal++ contributors", "license": "GPL-2.0; upstream project asset, trademarks retained"}]
---

Xournal++ gives you pages to write and draw on with a pen tablet or mouse, and it can load a PDF as the background so you annotate on top of it. Pressure-sensitive styluses from makers such as Wacom, Huion and XP-Pen work, and stylus or mouse buttons can be mapped to different tools and colours.

On a PDF background you can select its text to copy, highlight, underline or strike it through, and follow its links. Blank pages take paper backgrounds for notes, scratch work or a whiteboard. The finished file exports to PDF, PNG or SVG from the window or from the command line.

- Pen, highlighter and eraser tools, with solid, dotted and other stroke styles
- Lines, arrows, circles, rectangles and splines, plus set-square and compass guides
- Layers you can hide or edit one at a time, and a sidebar of page previews for reordering pages
- A LaTeX editor for equations and formulas, which needs a LaTeX installation on the Mac
- Audio recorded while you write, attached to objects in the note and played back with the Play Object tool
- Plugins written in Lua

Xournal++ rewrites the older Xournal program and reuses parts of its code, including the stroke recognizer. It also runs on Linux and Windows. PDF-XChange Editor, by contrast, lists Windows 10 and later as its only supported systems, so on a Mac you need something else to write, draw and highlight over PDF pages.

The 1.3.8 release has separate disk images for Apple silicon and Intel, each requiring macOS 10.15 or later. Both apps carry only an ad hoc signature, and the README says macOS refuses to run them. It gives two Terminal commands that strip the app's extended attributes and re-sign it locally.
