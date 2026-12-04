---
name: "Sarala"
summary: "Edits Markdown files in a single pane that styles each block as you leave it, with tables, math and diagrams rendered in place."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - editor
  - cross-platform
alternativeTo: ["typora"]
repository: "https://github.com/solancer/sarala"
website: "https://sarala.solancer.com"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/solancer/sarala/blob/main/LICENSE"
download: "https://github.com/solancer/sarala/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/solancer/sarala"
  - "https://github.com/solancer/sarala/blob/main/LICENSE"
  - "https://github.com/solancer/sarala/releases/tag/v1.8.0"
  - "https://sarala.solancer.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/solancer/sarala/releases/download/v1.8.0/Sarala_1.8.0_universal.dmg
    credit: Sarala contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sarala opens a folder of Markdown files and shows each document as formatted text, with no preview pane beside it. Click a paragraph, list or table and its Markdown marks appear, dimmed, for editing. Move away and the block renders again. Files stay plain `.md` on disk, so Git and any sync service work as usual.

It handles GitHub-flavoured Markdown in full, including tables you edit in place, task lists with working checkboxes, footnotes and front matter. Code fences get syntax colouring, LaTeX is typeset with KaTeX, and Mermaid and D2 blocks draw as diagrams. Documents open in tabs, and the sidebar holds a file tree, an outline and search across the folder. Focus, Typewriter and a raw Source mode are a menu away.

Two optional features sit on top. An AI assistant hands a document to Claude Code, Codex or Copilot CLI, whichever you already have installed, and shows its suggestions as word-level diffs to accept or reject. Voice typing turns speech into text with a model that runs on the Mac.

Typora renders Markdown inline in the same way, but its code is closed. Sarala is GPL-licensed, and the same editor also runs as a web app in the browser.

The Mac build is a universal app for Apple silicon and Intel, needs macOS 10.15 or later, and version 1.8.0 is signed and notarized. It registers for `.md` files, so Open With in Finder works.
