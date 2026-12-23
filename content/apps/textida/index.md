---
name: "Textida"
summary: "Opens text files larger than your memory and edits them as text, hex, trees or tables, with Git changes and Markdown."
category: "Developer tools"
tags:
  - text-editor
  - code-editor
  - markdown
  - git
  - data-analysis
  - cross-platform
alternativeTo:
  - ultraedit
  - notepad-plus-plus
repository: "https://github.com/nks-hub/textida"
website: "https://textida.nks-hub.cz"
license: "MIT"
licenseUrl: "https://github.com/nks-hub/textida/blob/main/LICENSE"
download: "https://github.com/nks-hub/textida/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/nks-hub/textida"
  - "https://github.com/nks-hub/textida/blob/main/LICENSE"
  - "https://github.com/nks-hub/textida/releases/tag/v0.1.21"
  - "https://textida.nks-hub.cz"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nks-hub/textida/releases/download/v0.1.21/Textida-0.1.21-osx-arm64.dmg
    credit: Textida contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Textida opens a log or data dump of many gigabytes without loading it whole. It reads the part you are looking at from disk, holds your edits separately, and leaves the untouched bytes as they were when you save.

Structured files have extra views over the same document:

- JSON, XML, YAML and NEON can be shown as source, a tree, a table or a graph, and values can be changed in place.
- CSV and TSV open as an editable table.
- Markdown has reading and editing modes with a live preview.
- Any file can be shown in hexadecimal.
- .NET libraries open as decompiled C#, read-only.

Folder search groups its matches by file. Git changes, staged and unstaged, are gathered in one tab, and a commit panel lets you stage them one by one instead of all together. Ten color themes are included. You can import more from TextMate or VS Code.

UltraEdit shares the focus on files that choke an ordinary editor, but its source is closed. Notepad++ is the nearest match on Windows and has no Mac version; Textida runs on both, and on Linux.

An MCP server is built in. It is off by default. Once you turn it on, you can share an open tab with an AI assistant and review each edit it proposes before accepting it. A shared selection is read-only.

Version numbers are still at 0.1, and new releases arrive every few days. The Mac app comes in separate builds for Apple silicon and Intel, is notarized by Apple, and requires macOS 14 or later.
