---
name: "codexU"
summary: "Tracks Codex, Claude Code, and Google Antigravity quotas, token totals, inference metrics, and daily tasks on your Mac."
category: "AI"
tags:
  - usage-tracking
  - coding-agents
  - widgets
  - menu-bar
repository: "https://github.com/shanggqm/codexU"
website: "https://shanggqm.github.io/codexU-site/"
license: "MIT"
licenseUrl: "https://github.com/shanggqm/codexU/blob/main/LICENSE"
download: "https://github.com/shanggqm/codexU/releases/latest"
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/shanggqm/codexU"
  - "https://github.com/shanggqm/codexU/blob/main/LICENSE"
  - "https://github.com/shanggqm/codexU/releases"
  - "https://shanggqm.github.io/codexU-site/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/shanggqm/codexU/releases/download/v1.4.0/codexU-1.4.0-mac-arm64.dmg
    credit: codexU contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Command + U to pull up quota windows, token totals, and daily tasks for OpenAI Codex, Claude Code, and Google Antigravity. It is written in Swift. Both the menu bar and desktop views gather data from the tools already installed on your Mac.

- Tracks 5-hour, 7-day, and monthly quota windows with reset counts, token totals, and cache hit rates.
- Scores agent activity, concurrency, and work hours into a local AI leadership view.
- Diagnoses Codex latency, throughput, thinking-token share, hourly trends, and context cache hit rates.
- Organizes daily tasks by status or project, with project, tool, and skill rankings.
- Offers built-in Liquid Glass themes, font sliders, and optional theme switching for Codex Reader.

It requires macOS 13 or later, with separate DMGs for Apple silicon and Intel Macs. Quota figures need Codex signed in, while Claude Code and Antigravity tracking are optional. Optional reading styles use `@easyuseai/codex-md-reader`, and external CLI installs run in Terminal only after you approve them in a prompt.

This unofficial tool is not affiliated with OpenAI, Anthropic, or Google. Data stays on your Mac without reading OAuth tokens, Keychain entries, prompts, or replies, and only automatic update checks contact GitHub Releases for public metadata. You can disable them. Because releases skip the Mac App Store, macOS may block first launch until you click Open Anyway in Privacy & Security.
