---
name: "AI Token Bar"
summary: "Shows how much of your Claude, ChatGPT and Copilot limits is used, with token counts and estimated costs."
category: "Developer tools"
tags:
  - menu-bar
  - usage-tracking
  - coding-agents
  - claude-code
  - notifications
repository: "https://github.com/serefkaynak/AITokenBar"
website: "https://serefkaynak.github.io/AITokenBar/"
license: "MIT"
licenseUrl: "https://github.com/serefkaynak/AITokenBar/blob/main/LICENSE"
download: "https://github.com/serefkaynak/AITokenBar/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/serefkaynak/AITokenBar"
  - "https://github.com/serefkaynak/AITokenBar/blob/main/LICENSE"
  - "https://github.com/serefkaynak/AITokenBar/releases/tag/v1.34"
  - "https://serefkaynak.github.io/AITokenBar/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/serefkaynak/AITokenBar/releases/download/v1.34/AITokenBar.dmg
    credit: AI Token Bar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AI Token Bar draws two rings in the menu bar: one for the five-hour limit of your Claude plan and one for the weekly limit. Click them for the time until each reset, today's tokens and a chart of the past week.

Other sources can be added. The app reads local logs from Claude Code, Codex, Gemini CLI, Qwen Code and OpenCode, and asks services such as OpenRouter, DeepSeek and GitHub Copilot for your balance or quota. A history window breaks usage down by source, model and project for up to a year.

- Notifications at 80 and 95 percent, and when a limit resets
- A daily and monthly budget, compared with estimated API prices
- Rules that switch Claude Code to a smaller model as the limit fills up
- A keep-awake option while an AI tool is working

Some of this depends on your sign-ins. By default the app reads Claude Code's session token from the Keychain and uses it to ask Anthropic for your limits through an unofficial address. Anthropic restricts what other tools may do with such tokens. If that worries you, a status line bridge gets the same numbers from Claude Code without the token. The ChatGPT and Copilot sources are off until you enable them.

Costs are estimates from a public price list. Usage inside the chat websites cannot be read.

The app needs macOS 14 or later, runs on Apple silicon and Intel, and is notarized. The interface comes in six languages.
