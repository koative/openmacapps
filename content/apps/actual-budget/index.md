---
name: "Actual Budget"
summary: "A local-first personal finance app for envelope budgeting, with optional self-hosted sync between devices."
category: "Productivity"
tags:
  - finance
  - budgeting
  - local-first
  - self-hosted
  - cross-platform
alternativeTo:
  - quicken
  - ynab
repository: https://github.com/actualbudget/actual
website: https://actualbudget.org
license: "MIT"
licenseUrl: https://github.com/actualbudget/actual/blob/master/LICENSE.txt
download: https://actualbudget.org/download/
arch: both
homebrew: "actual"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-11-02"
icon: ./assets/icon.png
sources:
  - https://github.com/actualbudget/actual
  - https://github.com/actualbudget/actual/blob/master/LICENSE.txt
  - https://actualbudget.org/download/
  - https://github.com/actualbudget/actual/releases
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Actual Budget showing the January budget with category totals and account balances in the sidebar."
    source: "https://github.com/actualbudget/actual/blob/0b6656b02af50e52f31e2c7aae8e30463fb23368/packages/desktop-client/public/screenshot_wide.png"
    credit: "Actual Budget contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/actualbudget/actual/master/packages/desktop-electron/icons/icon.png
    credit: "Actual Budget contributors"
    license: "MIT; upstream project asset, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/actualbudget/actual/blob/0b6656b02af50e52f31e2c7aae8e30463fb23368/packages/desktop-client/public/screenshot_wide.png"
    credit: "Actual Budget contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
---

Actual is a budgeting app built around envelope budgeting: every dollar of income is assigned to a category, and you track spending against those amounts month by month. It handles multiple accounts, imported bank files, scheduled transactions, rules that categorize transactions automatically, and reports on spending and net worth. YNAB budgets by the same envelope idea but keeps your data in its online service, while Actual stores the budget file on your Mac.

The desktop app keeps your budget on your Mac and works on its own. Syncing between devices or using it from a browser needs the separate Actual sync server, which you can host yourself or rent from third-party hosts such as PikaPods. The project is community-run, and the Mac download comes in Apple silicon and Intel builds.
