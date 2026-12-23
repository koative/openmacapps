---
name: "incake"
summary: "Double-entry personal finance ledger that imports statements, reconciles accounts in their own currencies and closes the month."
category: "Productivity"
tags:
  - finance
  - local-first
alternativeTo:
  - quicken
repository: "https://github.com/leslieeeth/incake"
website: "https://incake.app/en"
license: "AGPL-3.0"
licenseUrl: "https://github.com/leslieeeth/incake/blob/main/LICENSE"
download: "https://github.com/leslieeeth/incake/releases"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-19"
verified: "2026-12-19"
sources:
  - "https://github.com/leslieeeth/incake"
  - "https://github.com/leslieeeth/incake/blob/main/LICENSE"
  - "https://github.com/leslieeeth/incake/releases/tag/v0.1.0-beta.4.1"
  - "https://github.com/leslieeeth/incake/blob/v0.1.0-beta.4.1/docs/install.md"
  - "https://incake.app/en"
  - "https://github.com/koative/openmacapps/issues/130"
assets:
  - path: ./assets/icon.png
    source: https://github.com/leslieeeth/incake/releases/download/v0.1.0-beta.4.1/incake-0.1.0-beta.4.1-macos-arm64.zip
    credit: incake contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

incake keeps a personal ledger with double-entry bookkeeping and accrual accounting, and turns each finished month into a balance sheet, income statement and cash flow statement that can be exported to Excel. Every account keeps its own currency, and the reports use one reporting currency chosen when the ledger is created, from yuan, Hong Kong dollars, US dollars or euros. You import statements at month end, match a wallet payment such as Alipay or WeChat Pay to the card debit behind it so it counts once, review transfers and refunds, and post the month. Imports cover selected PDF statements from Bank of China, HSBC Hong Kong and N26, about 180 community CSV layouts, and Wise statements, and Interactive Brokers and Kraken can be connected to pull trades and holdings. A demo ledger lets you look around before importing anything. Quicken centers on day-to-day spending and budgets, while incake closes the books once a month.

The project is a public beta for Apple silicon only, and version 0.1.0-beta.4.1 is ad-hoc signed and not notarized, so approve the first launch in System Settings under Privacy & Security; the release page also publishes SHA-256 checksums. The app bundles its own Python runtime and shows its interface in a window served by a local web server on 127.0.0.1. Ledger files stay on the Mac. It goes online for exchange rates and prices, and for the brokerage and Wise accounts you choose to connect. The developer asks you to back up the whole ledger before each upgrade.
