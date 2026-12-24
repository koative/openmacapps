---
name: "BerryDB"
summary: "Connects to PostgreSQL, MySQL, SQLite, SQL Server, Redis, MongoDB, and more, with an optional AI assistant."
category: "Developer tools"
tags:
  - database-client
  - database
  - sql
alternativeTo:
  - tableplus
repository: "https://github.com/berry-apps/berrydb-desktop"
website: "https://db.berryhub.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/berry-apps/berrydb-desktop/blob/main/LICENSE"
download: "https://github.com/berry-apps/berrydb-desktop/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/berry-apps/berrydb-desktop"
  - "https://github.com/berry-apps/berrydb-desktop/blob/main/LICENSE"
  - "https://github.com/berry-apps/berrydb-desktop/releases"
  - "https://db.berryhub.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/berry-apps/berrydb-desktop/releases/download/v1.0.8/BerryDB-1.0.8.dmg"
    credit: "BerryDB contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Inspect PostgreSQL tables, Redis keys, and local SQLite files inside one AppKit data grid with no Electron runtime. Compared with TablePlus, BerryDB is Apache 2.0 open source.

- Connects to PostgreSQL, MySQL, MariaDB, SQLite, libSQL, SQL Server 2012 or later, Redis, Valkey, MongoDB, DynamoDB, Elasticsearch, and Qdrant.
- Streams query results in batches, caps output at 1,000 rows by default, and supports inline editing when a primary key exists.
- Stores passwords and API keys in the macOS Keychain, with built-in SSH tunneling and jump hosts.
- Explains queries, suggests indexes, and draws Mermaid ER diagrams via an optional AI assistant.
- Shares cached schemas with Claude Code, Codex, and Antigravity over a local MCP helper; live reads start off.

BerryDB requires macOS 15 or later on Apple silicon only. It refuses SQL Server 2008 R2 and older, libSQL lacks SSH tunneling, and SSH certificates or hardware keys are unsupported. Building from source requires FreeTDS from Homebrew.

Cloud AI mode offers a free trial then prepaid credit, sending your questions, database type, schema names, and up to 100 rows per query to BerryDB's service. On macOS 26 with Apple Intelligence, an on-device model is free and keeps turns off that service. MCP tool output goes to your agent's model provider. The download is signed and notarized by Apple.
