---
name: "OrcaQ"
summary: "Browses, edits and queries SQL databases, Redis, MongoDB, RabbitMQ and Kafka, with an AI agent built in."
category: "Developer tools"
tags:
  - database-client
  - database
  - sql
  - redis
  - mongodb
  - mcp
  - cross-platform
alternativeTo:
  - tableplus
  - datagrip
  - navicat
repository: "https://github.com/cin12211/orca-q"
website: "https://orca-q.com"
license: "MIT"
licenseUrl: "https://github.com/cin12211/orca-q/blob/main/LICENSE.txt"
download: "https://github.com/cin12211/orca-q/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/cin12211/orca-q"
  - "https://github.com/cin12211/orca-q/blob/main/LICENSE.txt"
  - "https://github.com/cin12211/orca-q/releases/tag/v1.1.26"
  - "https://orca-q.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/cin12211/orca-q/blob/main/assets/logos/icon.icns
    credit: OrcaQ contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OrcaQ connects to a database and opens its tables in a grid where you can filter, sort and edit rows in place. A second kind of tab holds a SQL editor with completion, variables, result tabs and charts. Saved connections are grouped into workspaces.

Supported systems include PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, CockroachDB, SQLite and DuckDB. Redis, MongoDB, RabbitMQ and Kafka have their own browsers. PostgreSQL gets the most complete support. Everything else is marked beta.

- Diagrams show how the tables in a schema relate to each other.
- Schema Diff compares two schemas and writes the migration SQL.
- Roles, permissions, backups and live sessions have their own screens, mainly for PostgreSQL.
- Environment tags and a strict mode ask for confirmation before changes reach a production database.

TablePlus and DataGrip are closed source and concentrate on databases, while OrcaQ also handles message queues. An optional AI agent answers questions about your data and waits for approval before running a query that changes anything. It uses your own API key or a coding agent already installed on the Mac, and the model provider sees what the agent reads. A local MCP server, off by default, can offer chosen connections to other AI clients.

The desktop app is built with Electron and takes about 400 MB. It needs macOS 12 or later, with notarized builds for Apple silicon and Intel. The same program also runs in a browser through npx or Docker, without SQLite and DuckDB files.
