---
name: "Backtickle"
summary: "Edits Markdown on the left and renders it on the right, with math, diagrams, citations and PDF or Word export."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - editor
  - cross-platform
alternativeTo:
  - typora
repository: "https://github.com/masud90/backtickle"
website: "https://masud90.github.io/backtickle/"
license: "MIT"
licenseUrl: "https://github.com/masud90/backtickle/blob/main/LICENSE"
download: "https://github.com/masud90/backtickle/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/masud90/backtickle"
  - "https://github.com/masud90/backtickle/blob/main/LICENSE"
  - "https://github.com/masud90/backtickle/releases/tag/v0.2.1"
  - "https://typora.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/masud90/backtickle/blob/main/src-tauri/icons/icon.icns
    credit: Backtickle contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Backtickle opens a Markdown file with the source on the left and the rendered page on the right. You can also keep only the reading view, for READMEs, notes or the instruction files coding agents read.

It recognises six flavours and picks one per document: CommonMark, GitHub Flavored Markdown, Obsidian, Pandoc or MultiMarkdown, Quarto or R Markdown, and MDX. A pill in the title bar overrides the guess.

- Math, Mermaid and Graphviz diagrams, task lists and callouts render in the preview.
- Pandoc citations read BibTeX and CSL bibliographies, and Obsidian wikilinks, embeds and properties are understood.
- The editor is CodeMirror 6, with list continuation, find and replace, and paste that turns web, Word or Excel content into Markdown.
- Documents export to HTML, PDF and Word.

Nothing inside a document is ever executed. Code chunks and MDX components are shown as text, and the app's own network use is a daily update check you can turn off.

Typora merges source and preview into one live view. Backtickle keeps them side by side and covers more flavours, including Quarto and Pandoc.

It is built with Tauri on the system web view. The Universal disk image runs on Apple silicon and Intel with macOS 14 or later. It is not signed or notarized, so the first launch needs Open Anyway in Privacy & Security. Windows and Linux builds come from the same release.
