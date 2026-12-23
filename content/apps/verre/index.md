---
name: "Verre"
summary: "Runs Claude Code, Codex, Cursor and other coding agents from one window, with a shared history and access from your phone."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - agents
  - remote-control
  - cross-platform
  - customization
repository: "https://github.com/EveningStudy/verre"
website: "https://github.com/EveningStudy/verre"
license: "MIT"
licenseUrl: "https://github.com/EveningStudy/verre/blob/main/LICENSE"
download: "https://github.com/EveningStudy/verre/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/EveningStudy/verre"
  - "https://github.com/EveningStudy/verre/blob/main/LICENSE"
  - "https://github.com/EveningStudy/verre/releases/tag/v0.8.0"
  - "https://github.com/EveningStudy/verre/blob/main/docs/remote.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/EveningStudy/verre/blob/main/apps/desktop/icon.png
    credit: Verre contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Verre gives the coding agents on your Mac one window. Pick a folder, pick an agent and type a prompt; the reply, the tool calls and the approvals appear in the same layout whichever agent does the work.

It starts each agent's own command-line program and passes your prompt on unchanged. Your existing sign-in, configuration files, hooks and MCP servers therefore keep working as they do in a terminal. Claude Code and Codex are supported directly. Another 22 tools, among them Cursor, Gemini CLI, GitHub Copilot, OpenCode and Goose, connect through the Agent Client Protocol, and you can add any other command that speaks it.

- The sidebar lists sessions from Verre, the vendors' own apps and the command line, and searches their transcripts.
- A raw log shows every message exchanged with an agent.
- Git changes appear as read-only diffs.
- Voice input can run offline with a downloaded model.

The same window can be opened from a phone or tablet. Scan a QR code on your local network, or use Tailscale or your own HTTPS address to reach it from elsewhere, with approvals and notifications. Anyone who is paired can steer agents that change files on your Mac, so pair with care.

Verre contains no agent and no model access. At least one supported tool has to be installed and signed in. The app is built on the system web view, with separate downloads for Apple silicon and Intel, and declares macOS 10.13 as its minimum. The builds are ad-hoc signed and not notarized, so macOS blocks them until you allow the app.
