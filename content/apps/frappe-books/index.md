---
name: "Frappe Books"
summary: "Keeps small-business accounts on your Mac: invoices, bills, payments, stock and double-entry reports in one local file."
category: "Productivity"
tags:
  - accounting
  - invoicing
  - finance
  - offline
  - cross-platform
alternativeTo:
  - quickbooks
repository: "https://github.com/frappe/books"
website: "https://github.com/frappe/books"
license: "AGPL-3.0"
licenseUrl: "https://github.com/frappe/books/blob/master/LICENSE"
download: "https://github.com/frappe/books/releases/latest"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "The developers ended the desktop version in October 2026 and archived its repository; a browser-based version replaces it."
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/frappe/books"
  - "https://github.com/frappe/books/blob/master/LICENSE"
  - "https://github.com/frappe/books/releases/tag/v0.36.0"
  - "https://github.com/frappe/books/issues/1566"
  - "https://github.com/frappe/frappe-books"
  - "https://quickbooks.intuit.com/online/mac/"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/frappe/books/blob/master/build/icon.png", "credit": "Frappe Books contributors", "license": "AGPL-3.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Frappe Books keeps the accounts of a small business on one Mac. You raise invoices and bills, record payments against them, and the entries post to a double-entry ledger in the background.

- Reports cover the general ledger, profit and loss, balance sheet and trial balance.
- Journal entries handle adjustments that no invoice or bill explains.
- Stock tools track items, locations, batches and serial numbers.
- A point-of-sale screen takes counter sales, with opening and closing shifts.
- A dashboard charts the main figures.

Each company is stored in a SQLite file on your own disk, and the app works without an internet connection. QuickBooks Online takes the other route: it runs in a browser and pulls transactions from your bank automatically. In Frappe Books you enter payments yourself or load them from a CSV file, and there is no payroll module.

Development of this desktop app has ended. In October 2026 the developers archived the repository and pointed users to a new Frappe Books that runs on a server and opens in a browser. The last desktop release, 0.36.0 from November 2025, still downloads and runs, but it will get no fixes or tax updates from them. Keep backups of your company file, and plan a way out before you put years of records into it.

That release has separate disk images for Apple silicon and Intel Macs. Both apps ask for macOS 10.13 or later and are notarized by Apple.
