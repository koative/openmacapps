---
name: "Osaurus"
summary: "A Mac AI harness that runs local MLX models or cloud providers with agents, memory, tools and an MCP server."
category: "AI"
tags:
  - local-ai
  - agents
  - chat
  - mcp
repository: https://github.com/osaurus-ai/osaurus
website: https://osaurus.ai
license: "MIT"
licenseUrl: https://github.com/osaurus-ai/osaurus/blob/main/LICENSE
download: https://github.com/osaurus-ai/osaurus/releases
macos: "15.5"
arch: apple-silicon
freeDownload: true
homebrew: "osaurus"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/osaurus-ai/osaurus
  - https://github.com/osaurus-ai/osaurus/blob/main/LICENSE
  - https://github.com/osaurus-ai/osaurus/releases
  - https://formulae.brew.sh/cask/osaurus
  - https://osaurus.ai
  - https://github.com/osaurus-ai/osaurus/blob/main/README.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/osaurus-ai/osaurus/main/App/osaurus/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "Osaurus, Inc."
    license: "MIT; upstream project asset, trademarks retained"
---

Osaurus gives you an assistant on your Mac that answers questions, changes its own settings after you approve them and hands tasks to agents. You open the chat window with a global hotkey or from Spotlight.

On first launch you choose where the thinking happens. Models can run locally through MLX, or you can connect an account at OpenAI, Anthropic, Gemini or another provider. Osaurus Cloud is a third, pay-as-you-go option. Agents and memory stay when you switch.

- A starter team covers Calendar and Reminders, Mail, Downloads and Notes, and the web.
- Automations run a workflow or agent on a schedule, a folder change or a webhook.
- Voice input includes on-device transcription and system-wide dictation.
- A local server speaks the OpenAI, Anthropic and Ollama APIs, and works with MCP clients.

Chats and memory are stored under `~/.osaurus/`, in plain text unless you turn on encryption. An optional filter swaps names, keys and other secrets for placeholders before text goes to a cloud model. Anonymous usage analytics and crash reports are both on by default, and each has its own switch in Settings.

Osaurus needs Apple silicon and macOS 15.5 or later. The code sandbox and Apple's on-device model require macOS 26. The standard download asks you to pick a model during setup, while a much larger version of about 4 GB bundles one so chat works offline straight away.
