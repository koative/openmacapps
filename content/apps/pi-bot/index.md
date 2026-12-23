---
name: "Pi Bot"
summary: "Gives jobs to a team of AI agents that work in folders you choose and ask before risky steps."
category: "AI"
tags:
  - agents
  - ai-agent
  - local-ai
  - automation
  - cross-platform
  - mcp
alternativeTo:
  - claude-cowork
repository: "https://github.com/pibotspace/PiBot"
website: "https://pibot.space"
license: "Apache-2.0"
licenseUrl: "https://github.com/pibotspace/PiBot/blob/main/LICENSE"
download: "https://github.com/pibotspace/PiBot/releases/latest"
freeDownload: true
macos: "13"
arch: both
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/pibotspace/PiBot"
  - "https://github.com/pibotspace/PiBot/blob/main/LICENSE"
  - "https://github.com/pibotspace/PiBot/releases/tag/v0.3.0"
  - "https://pibot.space"
  - "https://github.com/pibotspace/PiBot/blob/main/docs/guide/README.md"
  - "https://github.com/pibotspace/PiBot/blob/main/docs/privacy/en/outbound-connections.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/pibotspace/PiBot/blob/main/apps/desktop/build/icons/mac/512x512.png
    credit: Pi Bot contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type what you want done and Pi Bot passes it to one or more named AI agents, which it calls Bots. Each Bot has a role, a model, permissions and its own memory. In a group chat a coordinator writes a plan, you confirm it, and the members carry out the steps in the folder you picked.

Commands run in a sandbox. Actions that send something, spend money or delete for good need your approval every time. Every file change is listed for review, and on the Mac you can roll back to automatic checkpoints. An optional Android app lets you approve steps from your phone over an encrypted link.

- Routines start work on a schedule, when a folder changes or through a webhook.
- Claude Code, Codex, Cursor and OpenCode can join as Bots under the same approval rules.
- MCP servers, skills and knowledge bases can be connected.
- Option-Space opens a quick question box over any app.

Compared with Claude Cowork, Pi Bot is not tied to one company's models. It works with local models through Ollama, with OpenRouter or with your own API keys. The provider you choose receives your prompts, and paid providers bill you directly.

Pi Bot needs macOS 13 or later and has separate downloads for Apple silicon and Intel, each more than 300 MB. The project says its DMG has been notarized by Apple since version 0.2.1. Releases arrive often, and the app is still at version 0.3.
