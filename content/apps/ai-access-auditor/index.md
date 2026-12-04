---
name: "AI Access Auditor"
summary: "Lists the permissions, MCP servers, trusted folders and keys your AI coding agents have collected, and revokes them with undo."
category: "Privacy & security"
tags:
  - coding-agents
  - security
  - privacy
  - mcp
  - claude-code
  - cross-platform
repository: "https://github.com/dirmedmr-alt/ai-access-auditor"
website: "https://dirmedmr-alt.github.io/ai-access-auditor/"
license: "MIT"
licenseUrl: "https://github.com/dirmedmr-alt/ai-access-auditor/blob/main/LICENSE"
download: "https://github.com/dirmedmr-alt/ai-access-auditor/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "dirmedmr-alt/tap/ai-access-auditor"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dirmedmr-alt/ai-access-auditor"
  - "https://github.com/dirmedmr-alt/ai-access-auditor/blob/main/LICENSE"
  - "https://github.com/dirmedmr-alt/ai-access-auditor/releases/tag/v1.0.21"
  - "https://dirmedmr-alt.github.io/ai-access-auditor/"
  - "https://github.com/dirmedmr-alt/homebrew-tap/blob/main/Casks/ai-access-auditor.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dirmedmr-alt/ai-access-auditor/blob/main/desktop/build/icon.png
    credit: AI Access Auditor contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AI Access Auditor looks through the settings that coding agents leave on your Mac and shows what each one is allowed to do. Claude Code, Codex, Gemini CLI, Cursor, Copilot CLI, Zed, Cline and a dozen more keep their own allow lists, trusted folders and MCP servers. The app gathers them into one list, gives each item a risk level and a one-line explanation, and marks grants that have never been used.

It also checks the places around the agents:

- macOS privacy permissions held by AI apps and terminals, which needs Full Disk Access;
- launch agents, daemons and cron lines that start AI tools;
- API keys exported in shell startup files, and secrets left in agents' session logs, shown masked;
- agents running right now with approvals turned off;
- local Ollama or LM Studio servers that other devices on the network can reach.

Any grant can be revoked, at once or after a time limit, and each change is backed up first so it can be undone. A popup appears when an agent gains new access. Optionally, it asks before Claude Code, Codex or Gemini CLI runs a tool, through their own hook systems. Policy rules flag grants that match patterns you never want, and the same scan runs from the command line for CI.

The app is built with Electron and stays local, with a daily update check you can turn off. It needs macOS 13 or later on Apple silicon or Intel. Version 1.0.21 is notarized.
