---
name: QuickBooks
vendor: Intuit
website: https://quickbooks.intuit.com/
category: Productivity
summary: Small-business accounting service for invoices, expenses, bank transactions, sales tax and reports, with payroll as an add-on.
sources:
  - https://quickbooks.intuit.com/online/mac/
  - https://quickbooks.intuit.com/r/whats-new/quickbooks-desktop-stop-sell/
  - https://github.com/Gnucash/gnucash-docs/blob/stable/C/guide/ch_bus_features.docbook
  - https://github.com/Gnucash/gnucash-docs/blob/stable/C/guide/ch_importing.docbook
  - https://github.com/frappe/books/issues/1566
verified: '2026-12-23'
---

Small businesses use QuickBooks to send invoices, record expenses, pull in bank transactions and prepare tax figures. On a Mac that now mostly means QuickBooks Online in a browser. Intuit stopped selling QuickBooks Desktop Mac Plus to new US customers after September 30, 2024, while existing subscribers can renew.

GnuCash is the one to look at first. It keeps double-entry books with customers, vendors, invoices, bills and reports, and it is still maintained. Frappe Books feels closer to QuickBooks, with an invoice-first layout, stock and a point-of-sale screen. Its developers ended the desktop version in October 2026, so it gets no more fixes.

Neither app replaces QuickBooks completely:

- No payroll service. GnuCash can record wages, but you calculate taxes and deductions elsewhere.
- No automatic bank feed like the one in QuickBooks Online. GnuCash imports OFX, QFX, QIF and CSV files from your bank.
- No online card payments and no browser access for an accountant.
