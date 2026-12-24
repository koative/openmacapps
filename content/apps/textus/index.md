---
name: "Textus"
summary: "A Markdown editor that formats as you type, with export, math, diagrams and an optional AI assistant using your own provider."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - text-editor
  - ai-writing
  - cross-platform
alternativeTo:
  - typora
repository: https://github.com/CatVinci-Studio/Textus
website: https://textus.catvinci.com
license: "MIT"
licenseUrl: https://github.com/CatVinci-Studio/Textus/blob/main/LICENSE
download: https://github.com/CatVinci-Studio/Textus/releases
arch: both
homebrew: "textus"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/CatVinci-Studio/Textus
  - https://github.com/CatVinci-Studio/Textus/blob/main/LICENSE
  - https://github.com/CatVinci-Studio/Textus/releases
  - https://textus.catvinci.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/CatVinci-Studio/Textus/main/src-tauri/icons/icon.icns
    credit: "CatVinci Studio"
    license: "MIT; upstream app icon, trademarks retained"
---

Drafting in plain `.md` files happens in place, as Textus renders Markdown while you type. Tables, task lists, footnotes, code blocks, math, and Mermaid diagrams sit alongside your notes and sources. It also opens UTF-16 and Chinese GBK or GB18030 files, saving them in their original encoding until you convert to UTF-8.

You can export to PDF, Word, and HTML, open Obsidian vaults directly, import from Notion, or apply Typora themes. Plugins add a graph view, version history, quick preview, and a knowledge base, loading only when used.

- Optional AI tools suggest continuations, check typos and grammar, propose edits you accept or reject individually, and leave review comments.
- Connect your own provider with a ChatGPT or Claude sign-in, an API key, or a local Ollama model.
- Attach MCP servers or bring Claude Code and Codex into the AI panel as agents.
- Builds cover Apple silicon and Intel Macs, plus Windows, Linux, Android, and iOS (public beta); the app updates itself.

The editor works offline with no account or subscription, using about 110 MB for the first window and 55 MB per extra window according to the developer. AI traffic leaves your Mac only when you choose a remote provider, which bills you directly.
