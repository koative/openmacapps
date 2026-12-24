---
name: "Postbird"
summary: "Open-source PostgreSQL desktop client for browsing tables, editing rows and running SQL on macOS, Linux and Windows."
category: "Developer tools"
tags:
  - database-client
  - database
  - cross-platform
repository: "https://github.com/Paxa/postbird"
website: "https://github.com/Paxa/postbird"
license: "MIT"
licenseUrl: "https://github.com/Paxa/postbird/blob/master/LICENSE"
download: "https://github.com/Paxa/postbird/releases/latest"
arch: both
homebrew: "postbird"
macos: "14"
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "No release since November 2019."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Paxa/postbird"
  - "https://github.com/Paxa/postbird/blob/master/LICENSE"
  - "https://github.com/Paxa/postbird/releases"
  - "https://github.com/Paxa/postbird/releases/download/0.8.4/Postbird-0.8.4.dmg"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Paxa/postbird/blob/master/build_files/icon.icns"
    credit: "Pavel Evstigneev"
    license: "MIT; upstream app icon, trademarks retained"
---

Connect to a PostgreSQL server or follow a `postgresql://` link to inspect tables, edit rows, check structure and DDL, and run SQL in a CodeMirror editor. Postbird handles import options including opening SQL files in the query editor with a 5 MB guard for large dumps. It also offers online `REPACK (CONCURRENTLY)` from the table menu, monitoring views, and snippets. Dark mode follows your macOS appearance.

Rewritten in TypeScript on Electrobun and Bun, Postbird uses native OS WebKit views instead of Electron, and bundles `pg_dump` and `psql` binaries for macOS and Windows. The README lists roughly 45 MB of idle memory, a cold boot under 80 ms, and a macOS download around 28 MB.

Press Command-K in the Query tab to open a built-in AI assistant. The assistant writes, explains, and optimizes SQL. It detects local tools including claude, agy, Apple Foundation Models, and Ollama, and supports cloud presets for Google AI Studio, Groq, and OpenAI-compatible endpoints. The developer says the assistant sends only schema metadata on demand and never row data unless you explicitly enable it.

Postbird requires macOS 14 or later with separate downloads for Apple silicon and Intel, and also ships for Linux and Windows. You can install it via Homebrew or the Mac App Store, or build from source with Bun.
