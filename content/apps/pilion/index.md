---
name: "Pilion"
summary: "Hands the tabs of a desktop browser to Claude Code, Codex and other ACP agents, with approvals, takeover and resumable sessions."
category: "AI"
tags:
  - browser
  - coding-agents
  - agents
  - mcp
  - automation
  - cross-platform
repository: "https://github.com/echoVic/pilion-browser"
website: "https://pilion.echovic.com"
license: "MIT"
licenseUrl: "https://github.com/echoVic/pilion-browser/blob/main/LICENSE"
download: "https://github.com/echoVic/pilion-browser/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/echoVic/pilion-browser"
  - "https://github.com/echoVic/pilion-browser/blob/main/LICENSE"
  - "https://github.com/echoVic/pilion-browser/blob/main/README.en.md"
  - "https://github.com/echoVic/pilion-browser/releases/tag/v0.2.14"
assets:
  - path: ./assets/icon.png
    source: https://github.com/echoVic/pilion-browser/blob/main/build/icon.png
    credit: Pilion contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pilion is a browser you share with a coding agent. You browse in it as usual, signed in to your own sites, and give an agent a task in the side panel, such as checking your unread GitHub notifications. The agent drives the tabs through MCP, using your sessions instead of a separate logged-out profile or a headless browser.

It speaks the Agent Client Protocol and finds Claude Code, Codex, Gemini CLI, Grok Build, OpenCode, Pi, Orca and Blade on its own. When an agent's adapter is missing, Pilion installs a pinned copy in its own data folder and leaves your global tools alone.

- New conversations start with full access, and every step is logged.
- Confirm before acting makes each page-changing action wait for your approval, or you can allow a whole task.
- Take over pauses the agent and keeps the conversation and tabs, and Hand back lets it continue from the same tab.
- A recorded demonstration can be saved as a skill the agent replays later.
- An agent on a remote server can drive the local browser over SSH.

Conversations keep their session ids, so they resume after a restart. Data stays on the computer, and the README comes in Chinese and English.

Pilion is an Electron app, also built for Windows and Linux, and it updates itself unless you turn that off. On the Mac it needs macOS 12 or later. Version 0.2.14 has separate Apple silicon and Intel downloads, signed and notarized.
