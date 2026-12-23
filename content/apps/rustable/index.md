---
name: "Rustable"
summary: "Browses and edits SQL, document, key-value and time-series databases, and can share its SQL tabs with an AI agent."
category: "Developer tools"
tags:
  - "database-client"
  - "database"
  - "sql"
  - "nosql"
  - "redis"
  - "mcp"
alternativeTo:
  - "tableplus"
  - "datagrip"
repository: "https://github.com/RustableApp/Rustable"
website: "https://rustable.app"
license: "MIT"
licenseUrl: "https://github.com/RustableApp/Rustable/blob/main/LICENSE"
download: "https://github.com/RustableApp/Rustable/releases/latest"
freeDownload: true
macos: "11"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/RustableApp/Rustable"
  - "https://rustable.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/RustableApp/Rustable/releases/download/v0.5.12/Rustable-macos-arm64.zip
    credit: Rustable contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rustable opens a database in its own window, where you browse tables, follow foreign keys, write SQL in tabs and change rows. Edits are staged first. You review the SQL they produce, undo what you did not mean, and only then apply it.

It has 24 connection types. PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle and DuckDB are there, along with ClickHouse, MongoDB, Elasticsearch, Redis, DynamoDB, Cassandra and InfluxDB. They are not equal. BigQuery, Snowflake, Athena, Cloudflare D1, Redshift, Greenplum and Vertica are marked Preview in the app, and what you can edit, import or export differs by engine.

- Groups and colors keep production apart from test connections, and TablePlus or TablePro connections can be imported.
- SSH tunnels and TLS are built in, and credentials go to the system keychain.
- Saved queries, history, completion and result export sit in the SQL editor.
- Redis has a browser for keys, values and expiry times.

Unlike TablePlus, Rustable is open source, and it lets an outside AI agent work in your open SQL tabs over MCP. There is no chat built in. You turn access on per connection, and Stop or Esc pauses it. Query text and result previews then go to that agent and may reach its model provider. This works for PostgreSQL, SQLite, MySQL and MariaDB.

Separate downloads for Apple silicon and Intel are notarized and update themselves. The Apple silicon build runs on macOS 11 or later. Development moves fast, with several releases in a week, and a browser demo with sample data lets you try it before installing.
