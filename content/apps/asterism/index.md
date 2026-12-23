---
name: "Asterism"
summary: "Places AI agents, folders, notes and terminals on a canvas, where links decide what each agent can use."
category: "AI"
tags:
  - "agents"
  - "coding-agents"
  - "whiteboard"
  - "mcp"
  - "cross-platform"
repository: "https://github.com/d3ara1n/asterism"
website: "https://asterism.dearain.dev"
license: "MIT"
licenseUrl: "https://github.com/d3ara1n/asterism/blob/main/LICENSE"
download: "https://github.com/d3ara1n/asterism/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/d3ara1n/asterism"
  - "https://github.com/d3ara1n/asterism/releases/tag/v2.2.0"
  - "https://asterism.dearain.dev"
  - "https://github.com/d3ara1n/asterism/blob/main/README.md"
  - "https://github.com/d3ara1n/asterism/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/d3ara1n/asterism/blob/main/assets/icon/asterism.icns", "credit": "Asterism contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

In Asterism you put an agent on a canvas as a card and draw a link to the folder, note or terminal it should work with. A resource without a link never enters that agent's context. The drawing is the configuration, so a glance shows who can use what.

One agent is enough to start. Add a second to the same session and they can share materials and pass tasks to each other, while each keeps its own conversation. Every turn is stored as a tree, so you can go back to an earlier point and continue from there without losing the first attempt.

- Folder cards offer search, edits with diffs and command execution.
- Terminal cards are live and shared between you and a linked agent.
- To-do lists, timers and alarms carry work across sessions.
- MCP servers, web search and chat bridges for Telegram, Discord, Slack and QQ connect when you set them up.
- Roles and skills store habits you want an agent to repeat.

You bring the model: an Anthropic, OpenAI or compatible API key goes in Settings, and requests go straight to that provider. Links control what an agent is shown. They are not a sandbox, so an agent with a folder and a shell can still do damage outside it.

Error reports go to Sentry by default, without conversation content, and you can decline them at first launch. The Mac build needs Apple silicon and macOS 13 or later. It is self-signed and not notarized, so macOS blocks the first launch. Version 2.2.0 is the stable line; version 3 is in preview.
