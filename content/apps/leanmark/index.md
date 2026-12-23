---
name: "LeanMark"
summary: "Displays Markdown files with diagrams and math, and reloads the page whenever the file changes on disk."
category: "Writing"
tags:
  - markdown
  - reading
  - previews
  - offline
  - cross-platform
repository: "https://github.com/abooodbah/leanmark"
website: "https://abooodbah.github.io/leanmark/"
license: "MIT"
licenseUrl: "https://github.com/abooodbah/leanmark/blob/main/LICENSE"
download: "https://github.com/abooodbah/leanmark/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "abooodbah/tap/leanmark"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/abooodbah/leanmark"
  - "https://github.com/abooodbah/leanmark/blob/main/LICENSE"
  - "https://github.com/abooodbah/leanmark/releases/tag/v0.13.0"
  - "https://abooodbah.github.io/leanmark/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/abooodbah/leanmark/blob/main/site/assets/leanmark-icon.png
    credit: LeanMark contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a Markdown file in LeanMark and you get a formatted page to read, not an editor. When another program changes the file, the page reloads and keeps your place. That makes it handy next to a coding agent that is still writing a plan or report.

It renders the GitHub flavor of Markdown, with tables, task lists, callouts, footnotes and colored code blocks. Mermaid diagrams and math formulas are drawn on your Mac without a connection. An outline follows the section you are reading, and there is a find bar, zoom and printing.

Files are treated with suspicion by design:

- Raw HTML is switched off, so a document cannot run scripts of its own.
- Images and content from the internet are blocked.
- Local images and links to other Markdown files do work.

There are five themes, among them two softer dark ones, and settings for text width and language. Files over 32 MiB are refused. LeanMark cannot edit, and it has no vault or folder view.

The macOS version is labeled a preview, and some features described for Windows, such as opening a link in a new tab, are missing from it. It uses the web view built into macOS, which keeps the download below 2 MB. The app is universal for Apple silicon and Intel and requires macOS 12 or later. It is ad-hoc signed and not notarized; choose Open Anyway in Privacy & Security after the first attempt. The app sends no telemetry.
