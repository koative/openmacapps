---
name: "Koru"
summary: "Local-first notes and documents workspace with coding agents as tabs, and device-to-device sync without a cloud server."
category: "Productivity"
tags:
  - note-taking
  - markdown
  - local-first
  - agents
alternativeTo:
  - evernote
  - notion
repository: "https://github.com/koruworks/mono"
website: "https://koru.do"
license: "MPL-2.0"
licenseUrl: "https://github.com/koruworks/mono/blob/main/LICENSE"
download: "https://github.com/koruworks/mono/releases"
macos: "13.4"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/koruworks/mono"
  - "https://github.com/koruworks/mono/blob/main/LICENSE"
  - "https://github.com/koruworks/mono/releases"
  - "https://koru.do"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/koruworks/mono/blob/main/assets/koru.icns"
    credit: "Koru Works, Inc."
    license: "MPL-2.0 code license; the Koru icon is a trademark of Koru Works, Inc., trademarks retained"
---

Write notes, track tasks, and keep files offline without creating an account. Koru is an open-source, local-first alternative to Notion built in Rust. Documents hold tables, images, checklists, and diagrams, and on-device Koru Voice turns speech into text.

Import existing notes from Evernote, OneNote, Notion, Google Docs, Markdown, or TextBundle, and export documents anytime as Markdown or TextBundle. Keep everything on one device, sync directly between linked devices with iroh, or sign in to optional Koru Cloud.

- Tasks inside documents also appear in the Today view, and both show the same underlying item.
- A built-in MCP server connects Claude Code, Codex, and Ollama so agents can read and edit your workspace.
- Bots run scheduled routines, such as checking open tasks every Friday and flagging overdue items.
- Koru Free removes the note count limit for cloud sync and gives hosted MCP assistants 500 daily actions; local MCP stays unlimited.

Koru requires an Apple silicon Mac running macOS 13.4 or later and a Metal-capable GPU. It is pre-1.0, and the disk image is signed and notarized. Usage telemetry is opt-in and off by default, excluding documents, their names, and what you type. Online AI services still need an internet connection.
