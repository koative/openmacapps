---
name: "Claude Usage Tracker"
summary: "Tracks usage limits and reset times across Claude, Codex, Gemini, Grok, Antigravity, and Muse Code in the menu bar."
category: "AI"
tags:
  - menu-bar
  - coding-agents
  - usage-tracking
  - monitoring
repository: https://github.com/hamed-elfayome/Claude-Usage-Tracker
website: https://claudetracker.com
license: "MIT"
licenseUrl: https://github.com/hamed-elfayome/Claude-Usage-Tracker/blob/main/LICENSE
download: https://github.com/hamed-elfayome/Claude-Usage-Tracker/releases
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/hamed-elfayome/Claude-Usage-Tracker
  - https://github.com/hamed-elfayome/Claude-Usage-Tracker/blob/main/LICENSE
  - https://github.com/hamed-elfayome/Claude-Usage-Tracker/releases
  - https://claudetracker.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/hamed-elfayome/Claude-Usage-Tracker/main/Claude%20Usage/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Claude Usage Tracker contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

When you juggle multiple AI coding accounts, click the menu bar icon to see every remaining limit and reset time. Claude Usage Tracker monitors Claude, OpenAI Codex, Google Gemini, xAI Grok, Google Antigravity, and Meta Muse Code side by side. It shows session, weekly, daily, and per-model quotas, Enterprise monthly spend, API billing, and history charts.

Separate profiles keep accounts distinct. Switching a Claude profile switches your Claude Code login too. Optional working hours limit pace math to your schedule, and the Limiting Quota metric flags whichever cap runs out first. It also offers a terminal status line, Keep Awake, desktop widgets, and alerts at 75%, 90%, and 95%.

The app is signed and notarized, needs macOS 13 or later, and requires macOS 14 for desktop widgets. Install it via Homebrew, Nix, or direct download. Updates verify signatures over HTTPS. Saved credentials stay in the macOS Keychain, and CLI logins are read in place without copying them.

Quota reads send no prompts and spend no tokens. Usage data stays local. It contacts tracked services, their status pages, update servers, and a Settings sponsor JSON file at most every six hours with no identifiers. It sends one anonymous daily heartbeat containing only the app version.
