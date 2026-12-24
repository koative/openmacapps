---
name: "AI Meter"
summary: "Menu bar gauge showing how much of the Claude Code or Codex usage window is left, and when it resets."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - monitoring
repository: "https://github.com/getguruhat/ai-meter"
website: "https://guruhat.com/apps/ai-meter/"
license: "MIT"
licenseUrl: "https://github.com/getguruhat/ai-meter/blob/main/LICENSE"
download: "https://github.com/getguruhat/ai-meter/releases"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/getguruhat/ai-meter"
  - "https://github.com/getguruhat/ai-meter/blob/main/LICENSE"
  - "https://github.com/getguruhat/ai-meter/releases"
  - "https://guruhat.com/apps/ai-meter/"
---

Check your remaining Claude Code or Codex allowance from the menu bar before a long coding session, and pick either provider to see the time until reset. AI Meter tracks Claude's five-hour window, refreshes every five minutes, and can play a fanfare sound when a window refills to 100%.

It requires macOS 13 or later on Apple silicon and uses existing local sign-ins: `~/.codex/auth.json` for Codex, or the `Claude Code-credentials` Keychain entry for Claude, with `~/.claude/.credentials.json` as fallback. Because the app is not notarized yet, approve Open Anyway in System Settings under Privacy & Security on first launch. Missing credentials make the menu show AI with a dash, and a changed provider endpoint does the same until the app is updated.

Your first Claude check may trigger a Keychain prompt for AI Meter or `security`. Pick Always Allow to stop repeats. When a Claude CLI token expires, AI Meter runs `claude doctor` in the background at most every 10 minutes, using no allowance. It registers as a login item automatically, with a toggle in the About window.

Through the system `curl` command, AI Meter sends each saved token only to its own endpoint: Anthropic's `api.anthropic.com/api/oauth/usage` or OpenAI's `chatgpt.com/backend-api/wham/usage`. The developer says there is no account, no analytics, and no GuruHat server. Release bundles need neither Swift nor Xcode. Homebrew carries it too.
