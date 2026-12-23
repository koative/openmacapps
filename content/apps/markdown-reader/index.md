---
name: "Markdown Reader"
summary: "Displays Markdown files with a folder tree on the left and the outline of headings on the right."
category: "Writing"
tags:
  - markdown
  - reader
  - quick-look
  - diagrams
repository: "https://github.com/davidhoo/MarkdownReader"
website: "https://davidhoo.github.io/MarkdownReader/"
license: "MIT"
licenseUrl: "https://github.com/davidhoo/MarkdownReader/blob/main/LICENSE"
download: "https://github.com/davidhoo/MarkdownReader/releases/latest"
freeDownload: true
macos: "26"
arch: apple-silicon
notarized: false
homebrew: davidhoo/markdownreader/markdownreader
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/davidhoo/MarkdownReader"
  - "https://github.com/davidhoo/MarkdownReader/blob/main/LICENSE"
  - "https://github.com/davidhoo/MarkdownReader/releases/tag/v2.4.13"
  - "https://davidhoo.github.io/MarkdownReader/"
  - "https://github.com/davidhoo/MarkdownReader/blob/main/README.en.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/davidhoo/MarkdownReader/releases/download/v2.4.13/MarkdownReader.dmg
    credit: Markdown Reader contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a Markdown file or a whole folder and Markdown Reader shows the formatted page between a file tree and an outline. Click a heading in the outline to jump to it. The tree follows the folder on disk, so new and renamed files appear by themselves.

Reading comes first here, though you can switch to the source, fix a line and save. The app keeps your place when you move between the two views.

- Tables, task lists and other GitHub additions are rendered.
- Mermaid diagrams, LaTeX formulas and highlighted code work offline.
- PlantUML diagrams are sent to an online server to be drawn.
- There are 33 color themes, 20 of them dark.
- Pages can be exported as PDF.
- Command-P finds a file in the open folder by name.

A Quick Look extension brings the same rendering to Finder: select a file and press Space. The `mdr` command opens files or folders from a terminal. Several windows can be open at once, each with its own undo history.

There is no account and nothing to set up. The interface is available in English and in Simplified and Traditional Chinese, and follows the system language.

Markdown Reader needs macOS 26 and a Mac with Apple silicon. It is signed with a development certificate but not notarized. On first launch, Control-click the app and choose Open, or allow it in Privacy & Security.
