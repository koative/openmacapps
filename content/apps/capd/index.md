---
name: Capd
summary: "Captures web pages, text, links, notes, and images into a local SQLite library with full-text search and OCR."
category: Productivity
tags:
  - bookmarks
  - search
  - ocr
  - local-first
  - privacy
repository: https://github.com/jamiedavenport/capd
website: https://capd.jxd.dev
license: MIT
licenseUrl: https://github.com/jamiedavenport/capd/blob/main/LICENSE
download: https://github.com/jamiedavenport/capd/releases
arch: both
macos: "26"
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/jamiedavenport/capd
  - https://github.com/jamiedavenport/capd/blob/main/LICENSE
  - https://github.com/jamiedavenport/capd/releases
  - https://capd.jxd.dev
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/jamiedavenport/capd/main/Assets/capd.icns
    credit: Jamie Davenport
    license: MIT repository asset; Capd name and logo retained by the author
---

Press Control-Option-C anywhere on your Mac to save a web page, text selection, link, note, or image into a local library. Press Option-Shift-Space to search saved items using site, tag, and date filters, or press Control-Option-N in the confirmation HUD to add a note.

- Drag items to the menu bar or notch, use the macOS share sheet, or run the `capd` CLI; re-capturing an item updates it instead of duplicating it.
- Full-text search indexes page titles, readable article text, selections, notes, and text read from images through on-device OCR.
- Ask Cap, triggered by clicking it or prefixing a query with `?`, uses on-device Apple Intelligence for answers with clickable citations.
- On-device tagging organizes captures automatically without sending their contents off your Mac.
- The `capd` CLI exports data and runs `capd mcp` for read-only AI assistant access, while the Raycast extension adds search and capture commands.

Capd requires macOS 26 or later on Apple silicon or Intel Macs. All data sits in a local SQLite database and assets folder, with no account, subscription, cloud service, analytics, or telemetry. The build is notarized, so macOS opens it normally.

Page fetching, favicon requests, and update checks are documented in the project's privacy guide, including which network features can be turned off.
