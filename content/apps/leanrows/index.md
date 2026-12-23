---
name: "LeanRows"
summary: "Opens CSV, TSV, JSONL, log and Excel files with millions of rows, for reading only."
category: "Productivity"
tags:
  - data-analysis
  - spreadsheets
  - files
  - offline
repository: "https://github.com/abooodbah/leanrows"
website: "https://abooodbah.github.io/leanrows/"
license: "MIT"
licenseUrl: "https://github.com/abooodbah/leanrows/blob/main/LICENSE"
download: "https://github.com/abooodbah/leanrows/releases/latest"
freeDownload: true
macos: "11"
arch: both
notarized: false
homebrew: abooodbah/tap/leanrows
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/abooodbah/leanrows"
  - "https://github.com/abooodbah/leanrows/blob/main/LICENSE"
  - "https://github.com/abooodbah/leanrows/releases/tag/v0.10.0"
  - "https://abooodbah.github.io/leanrows/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/abooodbah/leanrows/blob/main/branding/leanrows-icon.png
    credit: LeanRows contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LeanRows shows tables that are too long for a spreadsheet. Excel stops at 1,048,576 rows, while LeanRows reads the file from disk as you scroll and does not load it into memory. That makes it handy for server logs, database exports and anything else that brings a normal editor to a halt.

- CSV, TSV, JSONL, log files and Excel workbooks can be opened. A workbook is shown one sheet at a time.
- Find has a match-case option, and you can jump straight to a row number.
- Columns can be sorted or hidden.
- The separator and text encoding can be corrected when the guess is wrong.
- Tabs keep several files open, and there are five color themes.

It cannot change a file. There is no editing, no formula and no chart, so a correction has to be made in another program. The advantage is that an original can be inspected without any risk of altering it.

The Mac version is a preview. LeanRows started on Windows, and the speed figures the project publishes were measured there. The Mac build passes automated tests, but at the time of version 0.10.0 nobody on the project had tried it by hand on a real Mac. Expect rough edges.

Version 0.10.0 is a universal build for Apple silicon and Intel with macOS 11 or later. It is ad-hoc signed and not notarized, and macOS asks for approval at first launch. No network connection is made unless you turn on the update check. English, Simplified Chinese, Japanese and Russian are available.
