---
name: 'CodexBar'
summary: 'Shows usage limits, credits and reset times for AI coding services such as Codex and Claude Code in the menu bar.'
category: 'AI'
tags:
  - coding-agents
  - usage
  - menu-bar
repository: https://github.com/steipete/CodexBar
website: https://codexbar.app
license: 'MIT'
licenseUrl: https://github.com/steipete/CodexBar/blob/main/LICENSE
download: https://github.com/steipete/CodexBar/releases
macos: "14"
arch: both
freeDownload: true
homebrew: "codexbar"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/steipete/CodexBar
  - https://github.com/steipete/CodexBar/blob/main/LICENSE
  - https://github.com/steipete/CodexBar/releases
  - https://codexbar.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/steipete/CodexBar/main/Icon.icns
    credit: 'Peter Steinberger and CodexBar contributors'
    license: 'MIT repository asset; CodexBar name and icon retained by the author'
---

CodexBar keeps your AI coding limits in the menu bar, so you can see what is left in a session before starting a long task. Enable the providers you use in Settings, then read their session, weekly or monthly windows and the countdown to each reset. Codex, Claude, Gemini and Copilot are among the more than 100 listed.

What it shows depends on what each provider exposes:

- credit balances, spend charts and local cost estimates for Codex and Claude
- incident badges from provider status pages
- one menu bar item per provider, or a merged item with a switcher
- widgets, quota notifications and a `codexbar` command for scripts

It reuses access you already have, such as OAuth logins, API keys, browser cookies and local log files, and stores no passwords. Cookie reading is opt-in. Full Disk Access is needed only for Safari cookies, and macOS may prompt for Keychain access when Chrome-style cookies are imported.

The developer says parsing happens on the Mac by default and the app reads a small set of known locations rather than crawling the disk. It needs macOS 14 or later and ships as a universal build. A Linux desktop version also exists.
