---
name: "tablex"
summary: "Connects to PostgreSQL, MySQL, SQLite, MongoDB, Redis and other databases through plugin drivers, with an editable data grid."
category: "Developer tools"
tags:
  - database-client
  - database
  - sql
  - nosql
  - mcp
  - cross-platform
alternativeTo: ["tableplus"]
repository: "https://github.com/tablex-org/tablex"
website: "https://tablex-org.github.io"
license: "AGPL-3.0"
licenseUrl: "https://github.com/tablex-org/tablex/blob/main/LICENSE"
download: "https://github.com/tablex-org/tablex/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tablex-org/tablex"
  - "https://github.com/tablex-org/tablex/blob/main/LICENSE"
  - "https://github.com/tablex-org/tablex/releases/tag/v0.1.15"
  - "https://tablex-org.github.io"
  - "https://tableplus.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tablex-org/tablex/blob/main/apps/tablex-gpui/assets/AppIcon.png
    credit: tablex contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

tablex opens database connections in tabs and shows query results in one grid, whether they come from PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, DuckDB, MongoDB, Redis or ClickHouse. Each database has its own driver plugin, which you install from a Driver Manager inside the app. CSV, JSON and Parquet files open as tables too.

The grid supports editing in place, with changes staged until you apply them, plus filters, detail panes for a cell or row, and export. SQL and MongoDB editors complete names and keep a query history across every connection. Connections live in a searchable tree with folders and SSH tunnels, and they can be imported from other clients. Split panes, a command palette and table diagrams round it out.

An optional assistant uses Anthropic, OpenAI, an OpenAI-compatible server or Ollama, reads the schema and asks before any statement that changes data. A separate MCP server exposes your saved connections to other AI tools. Like TablePlus, tablex is a fast desktop client for many databases at once. It is written in Rust with the GPUI framework and its source is open under the AGPL.

On macOS, passwords and the master key are kept in the Keychain. tablex needs macOS 12 or later and has separate builds for Apple silicon and Intel. Version 0.1.15 is not notarized, so the first launch needs your confirmation.
