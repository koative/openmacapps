---
name: "Tisty"
summary: "Keeps notes, documents and tasks as Markdown files that you and your AI agent can both work on."
category: "Productivity"
tags:
  - notes
  - note-taking
  - tasks
  - markdown
  - local-first
  - mcp
  - cross-platform
alternativeTo:
  - obsidian
repository: "https://github.com/rgdevment/Tisty"
website: "https://www.tisty.app"
license: "AGPL-3.0"
licenseUrl: "https://github.com/rgdevment/Tisty/blob/main/LICENSE"
download: "https://github.com/rgdevment/Tisty/releases/latest"
freeDownload: true
macos: "13.3"
arch: both
notarized: true
homebrew: rgdevment/tap/tisty
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/rgdevment/Tisty"
  - "https://github.com/rgdevment/Tisty/blob/main/LICENSE"
  - "https://github.com/rgdevment/Tisty/releases/tag/v1.60.0"
  - "https://www.tisty.app"
  - "https://github.com/rgdevment/Tisty/blob/main/NOTICE"
  - "https://github.com/rgdevment/Tisty/blob/main/PRIVACY.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/rgdevment/Tisty/blob/main/app/src-tauri/icons/icon.icns
    credit: Tisty contributors
    license: Tisty logo, not covered by the AGPL-3.0 code license; rights retained by Mario Hidalgo García
icon: ./assets/icon.png
---

Tisty holds your tasks, documents and ideas in one window and writes them to disk as plain Markdown. Type a task with a date or repeat in ordinary words and it is scheduled, without any AI involved. When the task is done, its steps and notes go to an archive that you can search later.

Documents can contain Mermaid diagrams, formulas and tables that add themselves up. A 3D map links everything you keep, and there is a diary with one page per day.

The other half is for coding agents. Through a local MCP server, Claude Code, Codex, Cursor and others can read one section of a document at a time, log their progress and plan steps. They cannot close a task or delete a document. That decision stays with you, and the server can be stopped at any moment. Whatever an agent reads goes to the company that runs it.

Obsidian has far more plugins and a phone app. Tisty comes with task planning and agent access built in, and its source is open.

Sync is optional. It uses your own Google Drive, OneDrive, WebDAV server or a shared folder, and the data can be encrypted with a 24-word phrase. The developer runs no server for it and says the app collects no telemetry.

Tisty needs macOS 13.3 or later. Notarized downloads exist for Apple silicon and Intel, and there is a Windows version. The interface is in English, Spanish and French.
