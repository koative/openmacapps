---
name: "AgentEd"
summary: "Edits Markdown files such as CLAUDE.md and AGENTS.md as formatted pages, with a live token count."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - writing
  - offline
  - cross-platform
alternativeTo:
  - typora
repository: "https://github.com/cgxopen/AgentEd"
website: "https://agentedapp.com"
license: "MIT"
licenseUrl: "https://github.com/cgxopen/AgentEd/blob/main/LICENSE"
download: "https://github.com/cgxopen/AgentEd/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/cgxopen/AgentEd"
  - "https://github.com/cgxopen/AgentEd/blob/main/LICENSE"
  - "https://github.com/cgxopen/AgentEd/releases/tag/v1.1.1"
  - "https://agentedapp.com"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/cgxopen/AgentEd/releases/download/v1.1.1/AgentEd_1.1.1_aarch64.dmg"
    credit: "Cătălin Vasile"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Open a Markdown file in AgentEd and you see headings, lists, tables and links as they will look, not the symbols behind them. You format text from a floating toolbar or by typing the usual Markdown shortcuts, and the file on disk stays a plain `.md`.

The app is aimed at the instruction files that AI coding tools read. A panel edits the YAML block at the top, a template starts a new set of agent instructions, and a counter estimates how many tokens the text will take up. The estimate uses one particular tokenizer, so other models will count differently. There is no chat and no model inside AgentEd.

It also treats a folder of notes as a connected set:

- Command-click a link to open the file it points to.
- The Files panel shows what the open document links to and what links back.
- A check over the folder finds links that lead nowhere.

If another program changes a file while you have it open, AgentEd notices when you save and asks whether to reload, overwrite or save elsewhere. Pasted images go into an `assets` folder beside the document. You can print or export to PDF.

Typora offers the same kind of in-place editing with many export formats. AgentEd exports only to PDF, and adds the token count and the link check. It works offline, has no account and makes no network calls of its own.

The Mac download is an Apple silicon build for macOS 11 or later. It is not notarized, and macOS asks you to approve it again in Privacy & Security after each update. The author develops mainly on Windows.
