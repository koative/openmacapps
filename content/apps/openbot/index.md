---
name: "OpenBot"
summary: "Runs coding agents such as Codex, Claude Code and Gemini as a team with separate chats and folders."
category: "AI"
tags:
  - agents
  - ai-agent
  - coding-agents
  - mcp
  - automation
alternativeTo:
  - claude-cowork
repository: "https://github.com/openbot-hub/openbot"
website: "https://openbot.run/"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0: personal use, study, research, hobby projects and nonprofit organisations may use, change and share OpenBot. Commercial use needs a separate licence from Synthetify Labs. This is not an open-source licence."
licenseUrl: "https://github.com/openbot-hub/openbot/blob/main/LICENSE"
download: "https://github.com/openbot-hub/openbot/releases/latest"
homebrew: "openbot"
freeDownload: true
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/openbot-hub/openbot"
  - "https://github.com/openbot-hub/openbot/blob/main/LICENSE"
  - "https://github.com/openbot-hub/openbot/releases/tag/v0.95.0"
  - "https://openbot.run/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "OpenBot showing a launch channel where several agents reply, with the chat list on the left."
    source: "https://github.com/openbot-hub/openbot/blob/2e8039f57173e03bdac195cfea521c3d64b628c3/apps/auth-api/public/openbot-demo.png"
    credit: "OpenBot contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/openbot-hub/openbot/blob/main/build/icon-production-macos-safe-area.png
    credit: OpenBot contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/openbot-hub/openbot/blob/2e8039f57173e03bdac195cfea521c3d64b628c3/apps/auth-api/public/openbot-demo.png"
    credit: "OpenBot contributors"
    license: "PolyForm-Noncommercial-1.0.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

OpenBot gives each AI agent on your Mac its own conversation, folder and memory, then lets them pass work to one another. It drives command-line agents you already use, among them Codex, Claude Code, Gemini, Grok, OpenCode, Cursor and GitHub Copilot. Claude Cowork stays with Anthropic's models, while OpenBot can put several makers' agents in the same channel.

- Channels hold a shared task with one owner, and you can stop, resume or reassign it.
- Agents can open and control a browser built into the window.
- Option+Space asks about something on screen. You mark an area, and only that selection is sent.
- Computer Use, which is optional, lets an agent operate other Mac apps. It needs Screen Recording and Accessibility permission.
- An agent can join a Google Meet call as a guest and answer in its chat.

Read the warning before installing. After one consent at first launch, agents run with full access and ask for no further approval. They can change files, run commands and use the network, so keep backups and give them only work you trust them with.

Agents also check on your plans by themselves unless you turn that off, which can spend credits. Most of them need an account or key with their maker. OpenCode's free models and local servers such as Ollama work without one, and an OpenBot account is optional. Data stays on the Mac, but each agent talks to its own provider.

New versions appear almost daily. The project provides signed and notarized downloads for Apple silicon and Intel, for macOS 13 or later.
