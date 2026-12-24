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
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/actualbudget/actual
  - https://github.com/actualbudget/actual/blob/master/LICENSE.txt
  - https://actualbudget.org/download/
  - https://github.com/actualbudget/actual/releases
  - https://actualbudget.org/docs/install/
  - https://actualbudget.org/docs/getting-started/sync/
  - https://actualbudget.org/docs/advanced/bank-sync/
  - https://actualbudget.org/docs/transactions/importing
  - https://actualbudget.org/docs/migration/nynab
  - https://www.ynab.com/features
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

Actual Budget has you assign the money you have to categories, then record or import transactions and watch each category's balance through the month. This is envelope budgeting, the method YNAB also follows. The difference is where the data lives: Actual keeps the budget file on your own computer and the desktop app needs no account.

- Import CSV, QIF, OFX, QFX or CAMT files from your bank.
- Set up scheduled transactions and rules that categorize new ones.
- Review spending and net worth reports.
- Bring an existing YNAB budget across from a JSON export.

The Mac app works on its own. Syncing between devices, phone access and bank connections need a sync server, which you can run yourself or rent from a host such as PikaPods. End-to-end encryption is optional, and a forgotten encryption password cannot be recovered.

Bank sync also requires your own credentials for a provider such as SimpleFIN or Enable Banking. It only fetches while Actual is open. Those keys are stored on the server outside end-to-end encryption, so whoever administers it could read them.

The project is community run, free and MIT licensed, with separate Mac downloads for Apple silicon and Intel.
