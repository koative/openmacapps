---
name: "EdgeEver"
summary: "Keeps notes in a three-pane notebook workspace with rich text or Markdown, a web clipper and AI, synced through your own server."
category: "Productivity"
tags:
  - notes
  - note-taking
  - self-hosted
  - sync
  - cross-platform
alternativeTo: ["evernote"]
repository: "https://github.com/tianma-if/edgeever"
website: "https://edgeever.org"
license: "AGPL-3.0"
licenseUrl: "https://github.com/tianma-if/edgeever/blob/main/LICENSE"
download: "https://github.com/tianma-if/edgeever/releases/latest"
arch: both
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tianma-if/edgeever"
  - "https://github.com/tianma-if/edgeever/blob/main/LICENSE"
  - "https://github.com/tianma-if/edgeever/releases/tag/v2.40.0"
  - "https://github.com/tianma-if/edgeever/blob/main/apps/desktop/README.md"
  - "https://github.com/tianma-if/edgeever/blob/main/docs/changes/2026-10-31-desktop-offline-session.md"
  - "https://github.com/tianma-if/edgeever/blob/main/docs/note-migration-guide.en-US.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tianma-if/edgeever/blob/main/apps/desktop/assets/icon.icns
    credit: EdgeEver contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EdgeEver keeps notes in the classic three-pane layout: a notebook tree, a note list and the editor. Each note switches between a rich-text view and Markdown, and folders nest as deep as you like, with tags, drag-and-drop sorting and full-text search.

Notes go well past plain text:

- tables with named views and filters, and public forms that collect entries;
- mind maps and Mermaid diagrams;
- PDF and Word previews, with attachments that open in their own Mac apps and save back into the note;
- math and chemistry formulas, templates and revision history.

A browser extension clips whole articles as Markdown, selected text and images, or a chosen region of a page. It has dedicated parsers for X, Reddit, GitHub, YouTube, Bilibili and other sites. On the Mac, a global shortcut captures part of the screen straight into a note. AI features generate tables and diagrams, and an MCP server lets AI agents read and write your notes.

The desktop app needs a server. You deploy your own instance first, either on Cloudflare's free quotas or with Docker on a VPS or NAS, and sign the desktop app in to it. Once signed in, the Mac app stores notes in a local SQLite database, keeps editing offline and syncs changes when the server is back.

Evernote offers the same notebook-and-clipper workflow, but only on Evernote's own servers. EdgeEver puts the server in your hands, and it imports Evernote's ENEX export files along with notes from Obsidian, Joplin and Notion.

The Mac app is built on Electron, with separate downloads for Apple silicon and Intel.
