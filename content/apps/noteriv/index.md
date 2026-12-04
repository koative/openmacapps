---
name: "Noteriv"
summary: "Markdown notes app that opens a folder as a vault, with wiki-links, a graph view, plugins and Git or WebDAV sync."
category: "Productivity"
tags:
  - markdown
  - notes
  - note-taking
  - knowledge-base
  - local-first
  - sync
  - plugins
  - cross-platform
alternativeTo: ["obsidian"]
repository: "https://github.com/thejacedev/Noteriv"
website: "https://www.noteriv.com/"
license: "MIT"
licenseUrl: "https://github.com/thejacedev/Noteriv/blob/main/LICENSE"
download: "https://github.com/thejacedev/Noteriv/releases/latest"
macos: "10.13"
arch: both
notarized: false
featured: false
freeDownload: true
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/thejacedev/Noteriv"
  - "https://github.com/thejacedev/Noteriv/blob/main/LICENSE"
  - "https://github.com/thejacedev/Noteriv/releases/tag/v3.0.7"
  - "https://www.noteriv.com/"
  - "https://thejacedev.github.io/Noteriv/getting-started/from-obsidian"
assets:
  - path: ./assets/icon.png
    source: https://github.com/thejacedev/Noteriv/releases/download/v3.0.7/Noteriv_3.0.7_universal.dmg
    credit: Noteriv contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Noteriv edits a folder of plain Markdown files, which it calls a vault, and links the notes together. You write in live preview, source or read mode, link notes with `[[note name]]`, and see every note that points back at the current one in a backlinks panel. A graph view draws the whole vault as a web of linked notes.

- Tags can nest, as in `#parent/child`, and daily notes, bookmarks, an outline panel and full-text search cover the rest of the organising.
- Mermaid diagrams, KaTeX maths, callouts and footnotes render inline.
- Dataview blocks query the vault like a database, and flashcards in a note are reviewed with spaced repetition.
- A canvas, a drawing editor and PDF annotation sit alongside the notes.
- Plugins, themes and CSS snippets extend it.

Sync is up to you. Noteriv can push and pull a vault to a GitHub repository every few seconds, use a WebDAV server such as Nextcloud, or work from a Google Drive, Dropbox or iCloud folder. An optional MCP server lets an AI assistant read and edit the vault.

Obsidian is the obvious comparison, and Noteriv opens an existing Obsidian vault as it is, keeping wiki-links, tags, frontmatter and callouts. The real difference is the licence: Obsidian is closed source, while Noteriv's code is MIT and it syncs through your own Git repository or WebDAV server.

It is built on Tauri 2 and installs at about 15 MB. The Mac download is a Universal disk image for Apple silicon and Intel that declares macOS 10.13 as its minimum. It is ad-hoc signed and not notarized, so you approve it in Privacy & Security on first launch. Windows and Linux builds sit beside it, and a mobile app is still in progress.
