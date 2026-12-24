---
name: "GridCraft"
summary: "Edits .xlsx spreadsheets with a formula bar, 500+ functions, dynamic arrays, PivotTables and charts."
category: "Productivity"
tags:
  - spreadsheets
  - xlsx
  - office
  - data
alternativeTo:
  - microsoft-excel
repository: "https://github.com/storytold/gridcraft"
website: "https://getartcraft.com/apps/gridcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/gridcraft/blob/main/LICENSE-APACHE"
download: "https://github.com/storytold/gridcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "gridcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/gridcraft"
  - "https://github.com/storytold/gridcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/gridcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/gridcraft/blob/main/ROADMAP.md"
  - "https://github.com/storytold/gridcraft/releases/tag/v0.20.0"
  - "https://getartcraft.com/apps/gridcraft"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "GridCraft showing a quarterly sales sheet with a table, a bar chart and a pie chart under a ribbon toolbar."
    source: "https://github.com/storytold/gridcraft/blob/75bd528a468fd42a1ad2855fd82a1d691c35bcec/docs/images/hero-sales.png"
    credit: "GridCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/gridcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.gridcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/gridcraft/blob/75bd528a468fd42a1ad2855fd82a1d691c35bcec/docs/images/hero-sales.png"
    credit: "GridCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

GridCraft opens .xlsx workbooks in a grid with the formula bar, Name Box, sheet tabs and fill handle where Excel users look for them. You build a formula by clicking cells, and each reference takes a colour that matches its outline on the sheet.

Underneath, a calculation engine tracks which cells depend on which and recalculates only what changed. It supports dynamic arrays that spill into neighbouring cells, over 500 worksheet functions, and LET, LAMBDA, MAP and REDUCE for writing your own. Around the grid sit:

- sort, AutoFilter, Flash Fill, data validation, outlining and subtotals
- conditional formatting and the full number-format language
- PivotTables with filters, field lists and date grouping
- seventeen chart types, plus sparklines in cells

Styles, formulas, tables, comments, charts, pictures and print settings round-trip through .xlsx. CSV and TSV work too. Old .xls workbooks open with values, formulas and number formats but without formatting or objects, and XLSB and ODS sheets come in as saved values only.

Microsoft Excel is the comparison it invites. GridCraft contains no Excel code; it is a clean-room rewrite that reads Excel's file format from the published specification. That means your workbooks open directly, but fidelity on complicated real-world files is still rough. It is an alpha, about half ready for real work by its developers' estimate, and support for very large workbooks is next on its list.

GridCraft for Mac is a single universal disk image for Apple silicon and Intel, signed and notarized, needing macOS 11 or later. It asks for no account or subscription and sends no telemetry. A separate command-line tool evaluates formulas and prints ranges, and its MCP server lets AI agents read and write cells.
