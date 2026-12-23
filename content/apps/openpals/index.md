---
name: "Openpals"
summary: "Gives each AI bot its own chat, memory and schedule, using the coding agents you already have."
category: "AI"
tags:
  - "agents"
  - "ai-agent"
  - "chat"
  - "automation"
  - "computer-use"
repository: "https://github.com/borjasolerme/Openpals"
website: "https://openpals.si"
license: "Apache-2.0"
licenseUrl: "https://github.com/borjasolerme/Openpals/blob/main/LICENSE"
download: "https://github.com/borjasolerme/Openpals/releases/latest"
freeDownload: true
macos: "12"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/borjasolerme/Openpals"
  - "https://github.com/borjasolerme/Openpals/releases/tag/openpals-3500687"
  - "https://openpals.si"
  - "https://github.com/borjasolerme/Openpals/blob/main/README.md"
  - "https://github.com/borjasolerme/Openpals/blob/main/docs/self-hosting.md"
  - "https://github.com/borjasolerme/Openpals/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/borjasolerme/Openpals/blob/main/build/icon-1024.png", "credit": "Openpals contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

In Openpals every contact is a bot. You create a researcher, a writer or an inbox helper, give each its own instructions and skills, and talk to them in separate chats. Each one remembers its own work.

The thinking is done by an agent you already use. Claude Code, Codex, Cursor, OpenCode and several others can drive a bot, so one of them must be installed and signed in, and its limits and costs apply.

- Automations start a bot on a schedule, from a webhook or when something happens in a connected app.
- Bots can ask each other questions and hand over tasks, or share a group chat.
- PDF, Word and Excel files they produce open in the conversation.
- Gmail, Slack, GitHub and many other services connect through Composio, or through your own MCP servers.
- A bot can work on this Mac, on a server you own or on another computer you lend it.

Lending a Mac means allowing Accessibility and Screen Recording, after which bots can click and type in your apps. Choose which bots may do that, and keep the approval prompts on.

Openpals is early, and some translations are incomplete. It began as a fork of OpenMausBot. Releases are named after code changes, not version numbers, and the app looks for new ones every six hours.

The Mac build is for Apple silicon and macOS 12 or later, and downloads at about 300 MB. It is signed with a development certificate and not notarized, so macOS blocks it until you allow it in Privacy & Security.
