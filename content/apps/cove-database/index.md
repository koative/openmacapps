---
name: "Cove"
summary: "Browses and edits PostgreSQL, MySQL, MongoDB, Redis and other databases in tabs, one connection each."
category: "Developer tools"
tags:
  - database-client
  - database
  - sql
  - redis
  - mongodb
alternativeTo:
  - tableplus
repository: "https://github.com/emanuele-em/cove"
website: "https://github.com/emanuele-em/cove"
license: "MIT"
licenseUrl: "https://github.com/emanuele-em/cove/blob/main/LICENSE"
download: "https://github.com/emanuele-em/cove/releases/latest"
freeDownload: true
macos: "15"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/emanuele-em/cove"
  - "https://github.com/emanuele-em/cove/blob/main/LICENSE"
  - "https://github.com/emanuele-em/cove/releases/tag/v0.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/emanuele-em/cove/blob/main/Cove/Assets.xcassets/AppIcon.appiconset/icon_512x512.png
    credit: Cove contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cove opens each database connection in its own tab, with schemas, tables, views and keys in a tree at the side. Click a table to see its rows. Edit a cell, and Cove shows the SQL it is about to run before you commit it.

The query editor highlights syntax and completes names. Connections are colored by environment, so a production tab is hard to mistake for a local one, and they come back when you reopen the app. SSH tunnels accept a password or a private key. Cove can also open an SQLite file that sits on a remote server over SSH.

Thirteen backends are supported: PostgreSQL, MySQL, MariaDB, SQLite, MongoDB, Redis, ScyllaDB, Cassandra, Elasticsearch, Oracle, SQL Server, ClickHouse and DuckDB.

Press Command-K to describe a query in words. Cove hands the request to the Claude Code or Codex command-line tool, if you have one installed and signed in. The tool receives the current query and the database structure but not your passwords.

TablePlus is the more complete product. Cove has no import or export, no query history and no row filtering yet, and all of these are on its roadmap. In exchange the code is open, and a new database type can be added by writing one Swift driver.

Version 0.2.0 dates from May 2026. It needs macOS 15 or later on Apple silicon. The build is ad-hoc signed and not notarized, so macOS blocks it the first time you open it. Another app named Cove, a workspace for coding agents, is unrelated.
