---
name: "Tolaria"
summary: "A keyboard-first desktop app for markdown knowledge bases, where every vault is a folder of plain files in Git."
category: "Productivity"
tags:
  - notes
  - markdown
  - knowledge-base
  - git
  - cross-platform
  - note-taking
alternativeTo:
  - obsidian
repository: https://github.com/refactoringhq/tolaria
website: https://tolaria.md
license: "AGPL-3.0-or-later"
licenseUrl: https://github.com/refactoringhq/tolaria/blob/main/LICENSE
download: https://github.com/refactoringhq/tolaria/releases/latest
arch: both
freeDownload: true
homebrew: "tolaria"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/refactoringhq/tolaria
  - https://github.com/refactoringhq/tolaria/blob/main/LICENSE
  - https://github.com/refactoringhq/tolaria/releases/latest
  - https://formulae.brew.sh/cask/tolaria
  - https://github.com/refactoringhq/tolaria/blob/main/site/concepts/ai.md
  - https://github.com/refactoringhq/tolaria/blob/main/site/start/install.md
  - https://github.com/refactoringhq/tolaria/blob/main/src/components/TelemetryConsentDialog.tsx
  - https://obsidian.md/sync
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Tolaria with a sidebar of note types, the inbox list, an open essay and its properties panel."
    source: "https://github.com/user-attachments/assets/8aeafb0a-b236-43c2-a083-ec111f903c38"
    credit: "Tolaria contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/refactoringhq/tolaria/main/src-tauri/icons/icon.png
    credit: "Refactoring and Tolaria contributors"
    license: "AGPL-3.0; upstream project asset, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/user-attachments/assets/8aeafb0a-b236-43c2-a083-ec111f903c38"
    credit: "Tolaria contributors"
    license: "AGPL-3.0-or-later (repository license); upstream README screenshot, trademarks retained"
---

Point Tolaria at a folder of Markdown files and you can browse, link and edit them as a knowledge base. Each vault is a Git repository, so every note has a history and you can sync through any remote you choose. Press Cmd+K to open the command palette.

- Wikilinks, backlinks and relationships connect notes.
- Types group notes without required fields or validation.
- An AI panel runs local agents such as Claude Code, Codex, GitHub Copilot or OpenCode.
- Chat-only models come from Ollama, LM Studio or hosted providers with your own setup.
- An MCP server lets outside tools search, read and write notes.

Obsidian sells its own sync service. Tolaria leaves syncing to Git and has no account or server of its own.

Notes work offline. Text goes elsewhere when you push to a remote or send a note to a hosted model, which receives the active note and linked context. Anonymous crash reporting is something the app asks you to allow, and you can change the answer in Settings.

Separate downloads cover Apple silicon and Intel Macs. Windows and Linux builds exist, though the project calls their support early, and the iPhone and iPad app is in beta.
