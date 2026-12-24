---
name: "TokenTracker"
summary: "Tracks token use and estimated cost across AI coding tools on your Mac, with a menu bar app and desktop widgets."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - widgets
  - cross-platform
repository: https://github.com/xiufengsun/TokenTracker
website: https://www.tokentracker.cc
license: "MIT"
licenseUrl: https://github.com/xiufengsun/TokenTracker/blob/main/LICENSE
download: https://github.com/xiufengsun/TokenTracker/releases/latest
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/xiufengsun/TokenTracker
  - https://github.com/xiufengsun/TokenTracker/blob/main/LICENSE
  - https://github.com/xiufengsun/TokenTracker/releases/latest
  - https://github.com/xiufengsun/homebrew-tokentracker
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/xiufengsun/TokenTracker/main/TokenTrackerBar/TokenTrackerBar/AppIcon.icns
    credit: "xiufengsun"
    license: "MIT; upstream project asset, trademarks retained"
---

When you switch between Claude Code, Codex CLI, Cursor, and Gemini CLI, TokenTracker gathers their local logs into one usage dashboard. The Mac build is a menu bar app with an embedded dashboard and needs no account or API keys.

You can also run the command-line tool via Node.js 20 or later to open the dashboard at `http://localhost:7680`. Cursor token reading uses the system `sqlite3` CLI when available, falling back to `node:sqlite` on supported Node releases. Hooks install automatically on first run.

- Usage dashboard showing trends, cost breakdowns by model, project attribution, and a GitHub-style activity heatmap.
- Desktop widgets for usage, activity heatmap, top models, and usage limits, plus a pixel pet that reacts to your coding activity.
- Real-time quota windows for tools such as Claude, Codex, Cursor, Gemini, and Copilot, caching the last good reading when a provider app closes.
- Cost estimates use LiteLLM pricing data with an offline snapshot. Models without published vendor rates are tracked by tokens but show $0 cost.

The developer says prompts, completions, and code never leave your machine, only token counts, timestamps, and model names. Pricing data refreshes daily when online, and the Service Status page checks official provider pages. Cross-device cloud sync is off by default, and the leaderboard requires opting in and signing in.
