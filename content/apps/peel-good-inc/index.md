---
name: "Peel Good Inc."
summary: "Prints shipping labels from PDFs and images on thermal printers, with rules for size and printer."
category: "Utilities"
tags:
  - menu-bar
  - automation
  - files
  - hardware
  - mcp
  - barcode
repository: "https://github.com/Fermium/peel-good-inc"
website: "https://fermium.ltd.uk/apps/peel-good-inc/"
license: "MIT"
licenseUrl: "https://github.com/Fermium/peel-good-inc/blob/main/LICENSE"
download: "https://github.com/Fermium/peel-good-inc/releases/latest"
freeDownload: true
macos: "15"
arch: both
notarized: true
homebrew: fermium/tap/peel-good-inc
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Fermium/peel-good-inc"
  - "https://github.com/Fermium/peel-good-inc/blob/main/LICENSE"
  - "https://github.com/Fermium/peel-good-inc/releases/tag/v0.9.3"
  - "https://fermium.ltd.uk/apps/peel-good-inc/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Fermium/peel-good-inc/blob/main/docs/brand/app-icon.png
    credit: Peel Good Inc. contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Peel Good Inc. sends a label to a thermal printer as soon as you drop its file on the menu bar icon. It trims the white margins of a PDF, PNG or SVG, turns the page if needed and enlarges the label to fill the paper. Barcodes are lined up with the dots of the print head so scanners can read them.

- Rules choose the printer, size and number of copies from the file name, page size, source website or the code on the page.
- A watched folder prints new files by itself. Files can also come from S3 storage or a web address.
- After printing, a file can be tagged, renamed, moved or put in the Trash.
- Zebra printers get ZPL directly over USB or the network, and Brother P-touch tape printers work without a driver too.
- Other thermal printers are used through the normal macOS print system.

Templates for common shipping labels are included, and a test shows which rule would match before any paper is used. Check automatic rules with care, because a wrong match prints or moves a file without asking.

The developers name one Zebra model, the GX420t, as tested, and list the PT-P750W among the Brother printers. Try a single label first if yours is a different one.

At start the app looks for printers on the local network, which macOS asks you to allow. A command-line tool is included. A local web interface for other programs and an MCP server for AI assistants are off until you enable them.

Version 0.9.3 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 15 or later.
