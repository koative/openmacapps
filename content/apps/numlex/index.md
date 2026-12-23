---
name: "Numlex"
summary: "Calculates as you type notes, with units, currencies, dates and results you can reuse on other lines."
category: "Productivity"
tags:
  - calculator
  - notes
  - cross-platform
repository: "https://github.com/Qulierm/Numlex"
website: "https://numlex.tech"
license: "MIT"
licenseUrl: "https://github.com/Qulierm/Numlex/blob/main/LICENSE"
download: "https://github.com/Qulierm/Numlex/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: false
homebrew: qulierm/tap/numlex
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Qulierm/Numlex"
  - "https://github.com/Qulierm/Numlex/blob/main/LICENSE"
  - "https://github.com/Qulierm/Numlex/releases/tag/6.0.1"
  - "https://numlex.tech"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Qulierm/Numlex/releases/download/6.0.1/Numlex.dmg
    credit: Numlex contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type a line such as `20% of 340` or `5 km + 300 m` in Numlex and the answer appears beside it. Each sheet works like a page of notes: words stay words, and the parts that are math get a result.

Give a value a name and later lines can use it. You can also place an answer inside another line as a small bubble. Change the first line, and every line that depends on it follows.

- Percentages, functions, section totals, interest and investment returns
- Length, mass, temperature and further units
- Currencies at downloaded exchange rates
- Dates, time zones and the weather in a place

Sheets are kept in folders. Quick Calculator is a slim floating bar for a single sum when you do not want to open the whole window.

Sheets and arithmetic work offline. Exchange rates, weather and place names need a connection. A line Numlex cannot read is marked as invalid instead of getting a guess.

Version 6 is a rewrite in Rust and Tauri that also runs on Windows and Linux. The 5.x releases were a Swift app for macOS 26, and the website still describes them. They cannot update themselves to version 6, but it can import their sheets.

The Mac download is for Apple silicon only. It is ad-hoc signed and not notarized, so macOS asks for confirmation the first time: Control-click the app and choose Open.
