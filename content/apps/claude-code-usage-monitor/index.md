---
name: "Claude Code Usage Monitor"
summary: "Menu bar battery icon and popover showing your Claude Code 5-hour and weekly usage, with rate limit reset countdowns."
category: "Developer tools"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
repository: "https://github.com/davidlikescat/claude-code-usage-monitor"
website: "https://github.com/davidlikescat/claude-code-usage-monitor"
license: "MIT"
licenseUrl: "https://github.com/davidlikescat/claude-code-usage-monitor/blob/main/LICENSE"
download: "https://github.com/davidlikescat/claude-code-usage-monitor/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/davidlikescat/claude-code-usage-monitor"
  - "https://github.com/davidlikescat/claude-code-usage-monitor/blob/main/LICENSE"
  - "https://github.com/davidlikescat/claude-code-usage-monitor/releases/latest"
---

Glance at the menu bar battery icon to see how much of your Claude Code 5-hour session remains before you hit a limit. Click it to open a popover with 5-hour and 7-day usage bars. Bars turn green below 50%, yellow from 50% to 80%, and red above 80%, with countdown timers to the next reset.

Claude Code Usage Monitor checks for credentials in a fixed order. It tries the Claude Code OAuth token in your macOS Keychain first, then `~/.claude/.credentials.json`, a saved API key, and `ANTHROPIC_API_KEY` in your shell profile. For Pro or Team plans, you can sign in through your browser with Anthropic OAuth.

- Configurable polling intervals of 1 minute, 5 minutes, 15 minutes, or 1 hour
- Optional launch at login via macOS ServiceManagement
- Manual API key entry when you prefer not to use OAuth
- Local build script (`./build.sh`) with no third-party dependencies

The app needs macOS 13 or later, and browser sign-in requires the Claude Code CLI. The README specifies Apple silicon only, while the latest release notes describe a universal binary for both Apple silicon and Intel. Because the release build is unsigned, Gatekeeper blocks a normal launch until you right-click ClaudeUsage.app and select Open.
