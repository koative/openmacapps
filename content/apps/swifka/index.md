---
name: "Swifka"
summary: "A read-only Kafka monitor that browses topics, decodes messages and charts consumer lag without any write access."
category: "Developer tools"
tags:
  - kafka
  - monitoring
  - developer-utilities
  - menu-bar
repository: https://github.com/Ender-Wang/Swifka
website: https://github.com/Ender-Wang/Swifka
license: "GPL-3.0"
licenseUrl: https://github.com/Ender-Wang/Swifka/blob/main/LICENSE
download: https://github.com/Ender-Wang/Swifka/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Ender-Wang/Swifka
  - https://github.com/Ender-Wang/Swifka/blob/main/LICENSE
  - https://github.com/Ender-Wang/Swifka/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Ender-Wang/Swifka/main/Swifka/Assets.xcassets/AppIcon.appiconset/Swifka_icon_256x256.png
    credit: "Ender Wang and Swifka contributors"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Connect Swifka to a Kafka or Redpanda cluster when you want to inspect topics and consumer lag without risking an accidental write.

Its service layer exposes only read operations, with no produce, delete, or admin actions in the app. You can manage multiple clusters, keep Swifka resident in the menu bar, and export or import cluster backups as zip archives.

- Browse topics, expandable partition metadata, broker leader distribution, and Schema Registry subjects with version history.
- Decode UTF-8, Hex, Base64, JSON, Protobuf (via imported `.proto` files), Avro, and Confluent wire-format messages, then search by keyword, regex, or JSON path with time-range filters.
- Chart throughput, consumer lag, and ISR health live or from SQL-downsampled history, and export chart data as `.xlsx` files.
- Set alert rules for ISR health, cluster lag, broker latency, or offline brokers to trigger macOS notifications and track history.

Swifka stores cluster configs as local JSON files, historical metrics in SQLite, and passwords or SASL credentials (PLAIN, SCRAM-SHA-256, SCRAM-SHA-512) in the macOS Keychain. Connections support TLS, and Schema Registry lookups run over HTTP to the URL you configure. In-app auto-updates query the GitHub Releases API, verify SHA-256 checksums, and replace the app. The interface supports English and Simplified Chinese, and building from source requires macOS 15.7 or later and Xcode 16.2 or later.
