---
name: "Tokens on Track"
summary: "Tracks Claude Code, Codex and OpenCode Go quota windows plus OpenRouter and Cursor spend, and warns when you burn too fast."
category: "Developer tools"
tags:
  - usage-tracking
  - claude-code
  - coding-agents
  - menu-bar
  - notifications
repository: "https://github.com/gnibu/tokens-on-track"
website: "https://github.com/gnibu/tokens-on-track"
license: "MIT"
licenseUrl: "https://github.com/gnibu/tokens-on-track/blob/main/LICENSE"
download: "https://github.com/gnibu/tokens-on-track/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gnibu/tokens-on-track"
  - "https://github.com/gnibu/tokens-on-track/blob/main/LICENSE"
  - "https://github.com/gnibu/tokens-on-track/releases/tag/v1.1.9"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gnibu/tokens-on-track/releases/download/v1.1.9/TokensOnTrack-1.1.9.dmg
    credit: Tokens on Track contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tokens on Track reads how much of each coding-agent quota you have used and compares it with how much you should have used by now. For every window, such as Claude's five-hour and weekly limits or Codex's week, it draws a bar with a tick where even spending would put you. Fill left of the tick means you are under budget.

It covers Claude Code, Codex and OpenCode Go quotas, plus OpenRouter and Cursor spending against their budgets. Any provider can be missing without affecting the rest.

- The menu bar shows the window in the most trouble as a ring, tinted green, orange or red by its pace.
- A dropdown lists every window with its reset time, and a desktop card shows the same reading behind your windows.
- Notifications fire once per stage: past a usage threshold, then off track, then way off track.
- Working hours can spread a quota over the weekdays and hours you actually work.

Readings refresh every ten minutes by default. Claude's token and any API key you add are kept in the Keychain.

Tokens on Track needs macOS 14 or later and at least one supported provider already signed in. Version 1.1.9 is a Universal build for Apple silicon and Intel, signed with a Developer ID and notarized.
