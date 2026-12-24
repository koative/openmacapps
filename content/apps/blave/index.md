---
name: "Blave"
summary: "Desktop workspace where Claude Code or Codex helps build, backtest and run trading strategies."
category: "AI"
tags:
  - coding-agents
  - agents
  - automation
  - cross-platform
repository: "https://github.com/Blave-TW/blave-agent"
website: "https://blave.org"
license: "Apache-2.0"
licenseUrl: "https://github.com/Blave-TW/blave-agent/blob/main/LICENSE"
download: "https://github.com/Blave-TW/blave-agent/releases"
homebrew: "blave"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Blave-TW/blave-agent"
  - "https://github.com/Blave-TW/blave-agent/blob/main/LICENSE"
  - "https://github.com/Blave-TW/blave-agent/releases"
  - "https://blave.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Blave-TW/blave-agent/releases/download/desktop-v0.1.48/Blave-0.1.48-universal.dmg
    credit: Blave contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Describe a trading idea to an AI agent, and Blave turns it into a strategy you can test and run on your Mac. Pick Claude Code, Codex, a DeepSeek key, or Blave AI. The workspace holds trades, parameter scans, and saved versions. Each new strategy gets look-ahead, parameter-plateau, walk-forward, and single-symbol MCPT p-value checks, with real fees enabled by default.

Backtests only describe the past, and live trading can lose all of your money. Only you can allocate funds or resume trading; the agent can only stop it. Every order is checked with the exchange and logged to `state/audit.jsonl`. Limit chase and split orders halt when a fill cannot be confirmed, and Blave asks before installing a shared strategy.

Paper trading requires no keys. Live orders connect to Binance, OKX, Bybit, BingX, Gate.io, Bitget, StockCoin, Bitunix, and Hyperliquid; Hyperliquid uses MetaMask in your browser for approval. For Taiwan index futures on macOS, only SinoPac Futures is supported; Capital Futures and President Futures require Windows.

The universal macOS build requires macOS 13 or later and is signed and notarized by Blave. Installed versions prompt you to update. Keeping strategies running with your Mac off via web or Telegram requires a paid cloud plan. The Blave name is a trademark, so forks must rename it.
