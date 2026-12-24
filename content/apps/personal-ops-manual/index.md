---
name: "Personal Ops Manual"
summary: "Browses a folder of Markdown setup docs for your machines and services, with read-only MCP access for agents."
category: "Productivity"
tags:
  - knowledge-base
  - markdown
  - mcp
  - agents
repository: "https://github.com/aka-kika/personal-ops-manual"
website: "https://ops-manual.akakika.com"
license: "MIT"
licenseUrl: "https://github.com/aka-kika/personal-ops-manual/blob/main/LICENSE"
download: "https://github.com/aka-kika/personal-ops-manual/releases/latest"
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/aka-kika/personal-ops-manual"
  - "https://github.com/aka-kika/personal-ops-manual/blob/main/LICENSE"
  - "https://github.com/aka-kika/personal-ops-manual/releases/latest"
  - "https://ops-manual.akakika.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/aka-kika/personal-ops-manual/releases/download/v2.4.1/Personal-Ops-Manual-2.4.1.zip"
    credit: "Kika (akakika.com)"
    license: "MIT; upstream app icon, trademarks retained"
---

Keep a folder of plain Markdown pages documenting every machine, service, and agent in your setup, then read them in a three-column viewer. Pages link to each other with wiki links, show backlinks so you can trace connections, and display frontmatter details at the bottom. You can search across the manual with Cmd-K and pin important pages to the top of any category.

The app only reads pages and never edits, creates, or deletes them. It requires macOS 26 or later, and the bundled MCP server requires Node 18 or later. To stop other agents with file access from changing your docs, a helper script applies the macOS locked flag to the folder while leaving the inbox open.

Seven MCP tools expose your docs to AI agents as read-only search and fetch calls, plus an inbox where agents append change reports. In Settings, you can connect the server to agents like Claude Code, Claude Desktop, Cursor, or Goose. A Drift view also checks frontmatter assertions against your Mac once a day.

The release build is Developer ID signed and notarized. GitHub status reads from your existing `gh` login and local `git`, so the app holds no token.
