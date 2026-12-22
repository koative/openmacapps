---
name: "VeoStocks"
summary: "Shows stock prices and charts in the menu bar, with your own price lines, dated events, holdings and price alerts."
category: "Utilities"
tags:
  - menu-bar
  - finance
repository: "https://github.com/strias/veostocks"
website: "https://santiagotrias.com/veostocks/"
license: "MIT"
licenseUrl: "https://github.com/strias/veostocks/blob/main/LICENSE"
download: "https://github.com/strias/veostocks/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
homebrew: strias/tap/veostocks
featured: false
added: "2026-12-22"
verified: "2026-12-22"
icon: "./assets/icon.png"
screenshots:
  - src: "./assets/screenshot.png"
    alt: "The VeoStocks panel with a list of tickers and the chart of the day open for one of them."
    source: "https://github.com/strias/veostocks/blob/main/docs/screenshot.png"
    credit: "Santiago Trias"
sources:
  - "https://github.com/strias/veostocks"
  - "https://github.com/strias/veostocks/blob/main/LICENSE"
  - "https://github.com/strias/veostocks/releases/tag/v1.6.0"
  - "https://santiagotrias.com/veostocks/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/strias/veostocks/blob/main/docs/icon.png"
    credit: "Santiago Trias"
    license: "MIT; upstream app icon, trademarks retained"
  - path: "./assets/screenshot.png"
    source: "https://github.com/strias/veostocks/blob/main/docs/screenshot.png"
    credit: "Santiago Trias"
    license: "MIT"
---

VeoStocks keeps your first ticker and its change for the day in the menu bar. Click it for a panel that lists every ticker with a small chart, its price and up to three change columns, then click a row to open a full chart from one day to five years.

- Price lines mark the levels you care about on the chart, each with a label and one of five colors.
- Dated events mark the days you bought, sold or expect news. Dividends and splits appear without setup.
- Alerts send a macOS notification when a price crosses a level or a stock moves by a set percentage in one day.
- Holdings record shares and cost, and the panel then shows value, gain today and total gain. An eye button hides the amounts.
- Pre-market and after-hours trades appear apart from the regular price, on US exchanges that have them.

Any symbol on Yahoo Finance works, including funds, indices, crypto and currencies. Totals are kept per currency because the app does not convert between them. Alerts are checked at each refresh, every five minutes by default, so they can arrive late and need the Mac awake. The Yahoo endpoint is unofficial and may change or stop.

Everything can be set in a Settings window or in a plain YAML file. There is no account and no analytics: the app talks only to Yahoo Finance and, once a day, to GitHub to see whether a newer version exists. Open at login is off until you turn it on. Version 1.6.0 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 14 or later. It was called stockbar before that version.
