---
name: "Tusk"
summary: "Browses, edits and queries 20 kinds of database, with a command palette and an AI panel that writes SQL for you to run."
category: "Developer tools"
tags:
  - "database-client"
  - "database"
  - "sql"
  - "nosql"
  - "redis"
  - "keyboard-shortcuts"
alternativeTo:
  - "tableplus"
  - "datagrip"
repository: "https://github.com/alpcanaydin/tusk"
website: "https://github.com/alpcanaydin/tusk"
license: "MIT"
licenseUrl: "https://github.com/alpcanaydin/tusk/blob/main/LICENSE"
download: "https://github.com/alpcanaydin/tusk/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: true
homebrew: "alpcanaydin/tusk/tusk"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/alpcanaydin/tusk"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alpcanaydin/tusk/releases/download/v0.2.1/Tusk-0.2.1-arm64.dmg
    credit: Alpcan Aydın
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tusk connects to a database, shows its tables in an editable grid and runs the SQL you write in tabs beside it. One window handles 20 engines, among them PostgreSQL, MySQL, SQLite, DuckDB, SQL Server, Oracle, ClickHouse, Snowflake, BigQuery, Redis and MongoDB.

- Double-click a cell to edit it. Pending edits and deletes are highlighted, then saved together in one transaction with ⌘S.
- Columns, types, defaults and indexes can be changed in the same grid, and Tusk writes the matching DDL.
- Connections go through an SSH tunnel if needed and can be imported from TablePlus, a Docker Compose file or a URL.
- PostgreSQL databases can be backed up and restored with client tools that ship inside the app.
- A console shows every statement Tusk sends, and query history is searchable.

Press ⌘⇧P for a palette that holds every action and its shortcut. The AI panel, opened with ⌘L, passes your question to Claude, Codex, Gemini CLI or another agent you have installed. It reads the table structure and puts a query in a new tab, but it cannot execute SQL itself. Whatever that agent sends goes out under its own account.

Unlike TablePlus, Tusk publishes its source code, and no feature sits behind a license. Passwords are kept in the macOS Keychain. The Mac build is for Apple silicon with macOS 14 or later, and it is signed and notarized. It looks for updates once a day and installs them when you restart or quit. Windows and Linux builds exist too.
