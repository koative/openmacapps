---
name: "Sive"
summary: "Answers questions about files and databases in plain language, showing the SQL and charts behind each reply."
category: "Productivity"
tags:
  - data-analysis
  - database
  - sql
  - visualization
  - ai
repository: "https://github.com/antvis/Sive"
website: "https://sive.antv.vision"
license: "MIT"
licenseUrl: "https://github.com/antvis/Sive/blob/main/LICENSE"
download: "https://github.com/antvis/Sive/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/antvis/Sive"
  - "https://github.com/antvis/Sive/blob/main/LICENSE"
  - "https://github.com/antvis/Sive/releases/tag/v1.0.3"
  - "https://sive.antv.vision/blog/antv-sive/"
  - "https://sive.antv.vision"
assets:
  - path: ./assets/icon.png
    source: https://github.com/antvis/Sive/blob/main/assets/sive.icns
    credit: Sive contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sive lets you ask a spreadsheet or database a question in ordinary words. It writes the query, runs it and replies with a finding, a table and a chart. Every reply keeps its working steps, so you can open the SQL, see which fields were grouped and check the returned rows.

- Files can be CSV, Excel, JSON, Parquet or plain text.
- Databases include SQLite, MySQL, PostgreSQL, SQL Server, MongoDB, ClickHouse and Snowflake.
- Several sources can be combined in one question.
- A query workspace is there for writing SQL yourself, with or without help from the model.
- Useful results are saved as cards and exported as PNG images.

You have to configure a model service before the questions work, and Sive does not include one. With a remote model, your question goes to that provider together with the context it needs, which can include table structures, queries and results. The original files, history and cards stay on the Mac. Check what a company allows before pointing it at customer data.

The app comes from the AntV team at Ant Group, known for its charting libraries, and was published as open source in December 2026. It is young, and updates arrive often. A language model can also misread a column, so the visible SQL deserves a look before a number goes into a report.

Version 1.0.3 is an Electron app of about 630 MB once installed. It is notarized by Apple and needs an Apple silicon Mac with macOS 13 or later.
