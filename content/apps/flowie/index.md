---
name: "Flowie"
summary: "Organizes notes as nested bullets you can zoom into, link, mirror and search, stored in a database on your Mac."
category: "Productivity"
tags:
  - outliner
  - note-taking
  - notes
  - local-first
  - keyboard-shortcuts
  - mcp
  - cross-platform
alternativeTo:
  - roam-research
repository: "https://github.com/wesleyel/flowie"
website: "https://flowie.org"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/wesleyel/flowie/blob/main/LICENSE"
download: "https://github.com/wesleyel/flowie/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "wesleyel/tap/flowie"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/wesleyel/flowie"
  - "https://github.com/wesleyel/flowie/blob/main/LICENSE"
  - "https://github.com/wesleyel/flowie/releases/tag/v1.2.3"
  - "https://flowie.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/wesleyel/flowie/blob/main/assets/icon.png
    credit: Flowie contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Flowie keeps your notes as one large outline. Any bullet opens as its own page, so a project can start as a line and grow without being moved to a new document.

Type `[[` to link to another bullet, and the target collects its backlinks. A mirror shows the same bullet in several places and stays in step wherever you edit it. Daily pages with a calendar work as a journal, and `#tags`, `@mentions` and saved searches gather related lines.

- LaTeX between dollar signs is rendered as you type.
- Bullets can be to-dos, headings, quotes, code or images.
- Command-K jumps to any bullet, and every shortcut can be changed.
- Deleted items stay in the Trash for 30 days.
- OPML, Markdown and plain text go in, including Workflowy exports. Markdown and OPML come out.

The structure will feel familiar if you come from Roam Research. The difference is where the notes live: Roam is an online service with an account, while Flowie keeps a SQLite database on your Mac and asks for no sign-in.

Syncing several devices means running the project's server yourself in Docker, or buying the App Store edition, which syncs through iCloud. The GitHub and Homebrew build is free and has no iCloud sync.

An MCP server in the settings lets AI assistants read or edit the outline, and their edits can be undone. Version 1.2.3 runs on Apple silicon and Intel with macOS 13 or later, and Apple has notarized it.
