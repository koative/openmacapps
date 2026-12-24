---
name: "TickerBar"
summary: "Menu bar stock ticker that rotates a watchlist, with intraday charts, price alerts and holdings from Yahoo Finance quotes."
category: "Utilities"
tags:
  - menu-bar
  - finance
  - widgets
repository: "https://github.com/TerrifiedBug/tickerbar"
website: "https://tickerbar.terrifiedbug.com"
license: "MIT"
licenseUrl: "https://github.com/TerrifiedBug/tickerbar/blob/master/LICENSE"
download: "https://github.com/TerrifiedBug/tickerbar/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/TerrifiedBug/tickerbar"
  - "https://github.com/TerrifiedBug/tickerbar/blob/master/LICENSE"
  - "https://github.com/TerrifiedBug/tickerbar/releases/tag/v1.5.2"
  - "https://tickerbar.terrifiedbug.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/TerrifiedBug/tickerbar/master/TickerBar/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "TerrifiedBug"
    license: "MIT; upstream app icon, trademarks retained"
---

When you want stock prices visible without leaving a browser tab open, TickerBar keeps one quote in the menu bar. Pin a single symbol or let it rotate through a watchlist while closed markets are skipped.

Open the watchlist to search tickers as you type, check intraday charts, review portfolio holdings, and see price alerts. You can switch between a single-line or compact two-line layout, replace real symbols with private display names, and read pre-market, after-hours, or overnight prices when Yahoo provides them.

- Adjusts text size, refresh timing, rotation speed, percentage changes, and dropdown background
- Supports portfolio currency selection, backup and restore, and launch at login
- Signs builds with an Apple Developer ID certificate and notarization, avoiding Gatekeeper prompts
- Installs via Homebrew with per-cask trust, or compiles locally with Xcode 15 on macOS 14 or newer

Network requests fetch quote data from Yahoo Finance for personal use, and the project is not affiliated with or endorsed by Yahoo. Prices can be delayed or incomplete, and Yahoo's terms govern your use of that data. Sparkle handles updates inside the app, and you can also update through Homebrew.
