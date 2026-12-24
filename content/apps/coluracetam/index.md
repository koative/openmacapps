---
name: "Coluracetam"
summary: "Previews Markdown in Finder Quick Look and a live split editor, imports PDFs as Markdown, and exports PDF or HTML."
category: "Writing"
tags:
  - markdown
  - quick-look
  - previews
  - reader
repository: https://github.com/kageroumado/coluracetam
website: https://kagerou.glass/coluracetam/
license: "MIT"
licenseUrl: https://github.com/kageroumado/coluracetam/blob/main/LICENSE
download: https://github.com/kageroumado/coluracetam/releases/latest
macos: "26"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kageroumado/coluracetam
  - https://github.com/kageroumado/coluracetam/blob/main/LICENSE
  - https://github.com/kageroumado/coluracetam/releases/latest
  - https://apps.apple.com/app/id6788680916
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kageroumado/coluracetam/main/.github/coluracetam-icon.png
    credit: "kageroumado"
    license: "MIT repository asset; name and icon retained by kageroumado"
---

Press Space on a `.md` or `.markdown` file in Finder to read the same rendered preview that Coluracetam opens in its live split editor. The app also creates file thumbnails for Finder and keeps selection and search working across the rendered document.

Coluracetam requires macOS 26 or later, so older versions of macOS cannot run it. It handles ordinary UTF-8 `.md` and `.markdown` files rather than a custom format.

Inside the editor, source text sits beside a live preview with light and dark modes and zoom shortcuts for ⌘+, ⌘−, and ⌘0. When another editor updates an open file on disk, Coluracetam reloads the file without losing your unsaved edits.

You can export documents to PDF or HTML, or open and import a PDF as Markdown. Besides GitHub releases, it installs through Homebrew with `brew install --cask kageroumado/tap/coluracetam`.
