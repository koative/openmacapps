---
name: "Apple Notes Exporter"
summary: "Exports Apple Notes libraries, including iCloud notes, to Markdown, HTML, PDF, and other formats with folders intact."
category: "Productivity"
tags:
  - notes
  - markdown
  - backup
  - conversion
repository: https://github.com/kzaremski/apple-notes-exporter
website: https://github.com/kzaremski/apple-notes-exporter
license: "GPL-3.0"
licenseUrl: https://github.com/kzaremski/apple-notes-exporter/blob/main/LICENSE
download: https://github.com/kzaremski/apple-notes-exporter/releases/latest
macos: "11"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kzaremski/apple-notes-exporter
  - https://github.com/kzaremski/apple-notes-exporter/blob/main/LICENSE
  - https://github.com/kzaremski/apple-notes-exporter/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kzaremski/apple-notes-exporter/main/icon/icon_1024.png
    credit: "Konstantin Zaremski"
    license: "GPL-3.0 repository asset"
---

You can pull an entire Apple Notes library, including iCloud notes, out of the app with its folder tree intact. Export options cover Markdown, HTML, PDF, DOCX, ODT, RTF, LaTeX, EPUB, ENEX, Anytype, plain text, and structured formats like JSON, CSV, and Org. Vector PDF redraws Apple Pencil strokes as sharp vector paths. Output lands in a folder, a ZIP or TAR archive, or one combined file.

Incremental sync works only with a folder destination, because the sync manifest must persist between runs. Archives and single files hide that option in the app, and the CLI and MCP server reject it. Single-file output excludes PDF, Vector PDF, DOCX, ODT, EPUB, and Anytype. Vector PDF keeps only handwriting and drops typed text, inline images, and other attachments, though notes without handwriting export as regular PDFs. Recently Deleted and hidden folders stay excluded unless you enable them.

Beyond the GUI, it ships the `notes-export` command-line tool, Shortcuts actions, and an MCP server. A progress tree tracks each note, letting you retry failures or filter to problems. The app remembers your format, options, reachable destination, and selection between launches. Upgrading from 2.1 requires a manual download once.

The app needs Full Disk Access to read your notes. Sparkle update checks run at most once a day and only with your permission. No note data is sent during those checks, and you can turn them off under Apple Notes Exporter > Automatically Check for Updates.
