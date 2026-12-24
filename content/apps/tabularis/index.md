---
name: "Tabularis"
summary: "A desktop SQL client with notebooks, a visual query builder, EXPLAIN graphs and driver plugins for many databases."
category: "Developer tools"
tags:
  - database-client
  - database
  - sql
  - cross-platform
alternativeTo:
  - tableplus
  - datagrip
repository: https://github.com/TabularisDB/tabularis
website: https://tabularis.dev
license: "Apache-2.0"
licenseUrl: https://github.com/TabularisDB/tabularis/blob/main/LICENSE
download: https://tabularis.dev/download
arch: both
notarized: true
homebrew: "tabularis"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/TabularisDB/tabularis
  - https://github.com/TabularisDB/tabularis/blob/main/LICENSE
  - https://tabularis.dev/download
  - https://github.com/TabularisDB/tabularis/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/TabularisDB/tabularis/main/src-tauri/icons/icon.png
    credit: "Tabularis contributors"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Connect to MySQL, MariaDB, SQLite, and PostgreSQL to browse schemas, run queries, and inspect results in a data grid. Tabularis ships with PostgreSQL installed as its official plugin and offers additional driver plugins for databases such as ClickHouse, DuckDB, MongoDB, Oracle, Redis, and SQL Server. Plugins speak JSON-RPC over stdio, so they can be written in any language.

Beyond the SQL editor and data grid, Tabularis includes SQL notebooks that combine SQL cells, Markdown cells, cross-cell variables, and charts. You can also build queries visually, inspect interactive EXPLAIN plan graphs, and trace blocking chains in Server Sessions. Optional AI text-to-SQL works with local models in Ollama, and a built-in MCP server lets AI agents read schemas and run queries, with write approval required by default.

Unlike TablePlus, which is commercial software, Tabularis is free and open source under the Apache-2.0 license. macOS builds cover both Apple silicon and Intel and are signed and notarized by Apple, so they open without extra Gatekeeper steps. You can also install via Homebrew or self-host Tabularis in a browser using Docker.

Tabularis checks for updates automatically when it starts and notifies you of new versions. Cloud database and AI plugins such as Neon and Google Gemini are available separately in the plugin registry if you choose to add them.
