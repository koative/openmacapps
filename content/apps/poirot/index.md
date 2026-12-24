---
name: "Poirot"
summary: "Browses Claude Code sessions, diffs, costs, and configuration from local files in a Mac app."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - history
  - menu-bar
repository: https://github.com/leonardocardoso/poirot
website: https://poirot.fyi
license: "MIT"
licenseUrl: https://github.com/leonardocardoso/poirot/blob/main/LICENSE
download: https://github.com/leonardocardoso/poirot/releases
macos: "15"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/leonardocardoso/poirot
  - https://github.com/leonardocardoso/poirot/blob/main/LICENSE
  - https://github.com/leonardocardoso/poirot/releases
  - https://poirot.fyi
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/leonardocardoso/poirot/main/Poirot/Resources/Assets.xcassets/AppIcon.appiconset/macOS_256pt_1x.png
    credit: "Leonardo Cardoso and Poirot contributors"
    license: "MIT repository asset; trademarks retained"
---

Poirot reads your local Claude Code transcripts and lets you search sessions, prompt history, plans, memory files, and debug logs with Command-K. The app parses JSONL transcripts from `~/.claude/projects/` and groups them by project with timestamps, model details, and token counts. Conversations render markdown, syntax-highlighted inline diffs, terminal output, tool calls, and collapsible thinking blocks, and sessions export to Markdown or PDF.

Recent projects load lazily in batches of 10, 20, 40, 50, 100, or all. Command-K searches only the data loaded so far.

A configuration view covers global and project slash commands, skills, hooks, plugins, output styles, TODOs, and MCP servers with live connection status. You can also create, edit, duplicate, delete, import, and export custom sub-agents as JSON. Files open in VS Code, Cursor, Xcode, or Zed, and Bash commands copy or open in terminals such as iTerm2, Warp, Ghostty, Kitty, or Alacritty.

An analytics dashboard tracks token usage, cost breakdowns, model distribution, and session trends. Live 5-hour and 7-day subscription rate-limit gauges appear in the dashboard and menu bar by reusing Claude Code's existing OAuth token. The developer says the app works offline with no login, tracking, analytics, or separate API key. Building from source requires macOS 15.0 or later and Xcode 16.0 or later, and the latest release uses the `a7t-ai/poirot` Homebrew tap.
