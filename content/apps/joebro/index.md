---
name: JoeBro
summary: "Runs coding agents side by side with a personal agent, using shared memory, voice and a paired iPhone."
category: AI
tags:
  - local-ai
  - agents
  - chat
  - coding-agents
  - local-first
alternativeTo:
  - claude-cowork
repository: https://github.com/joexk1/JoeBro
website: https://joebro.pages.dev
license: GPL-3.0
licenseUrl: https://github.com/joexk1/JoeBro/blob/main/LICENSE
download: https://github.com/joexk1/JoeBro/releases
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/joexk1/JoeBro
  - https://github.com/joexk1/JoeBro/blob/main/LICENSE
  - https://github.com/joexk1/JoeBro/releases
  - https://joebro.pages.dev
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/joexk1/JoeBro/main/JoeBro/Assets.xcassets/AppIcon.appiconset/icon_512.png
    credit: joexk1 and JoeBro contributors
    license: GPL-3.0 repository asset; JoeBro name and icon retained by the project
---

Run Claude Code, Codex, OpenCode, and Antigravity side by side in split panes, with nested subagents, queued follow-ups, permission modes, effort controls, and live usage rings. Approve or steer any running agent from your Mac or a paired iPhone.

Unlike Claude Cowork, JoeBro can run its personal agent on a model on your own Mac. Version 2 replaces the older all-in-one workspace with a single local backend shared between Mac and iPhone. Older workspace builds and the Windows and Linux Rust app are now in JoeBro Legacy. You can switch between local models and your own cloud API keys without losing chat history, memory, or MCP tools.

- Run local models from Ollama, LM Studio, localinf, llama.cpp, or vLLM, or plug in API keys for Anthropic, OpenAI, Google, and OpenRouter in one shared personal agent.
- Start Live Voice for speech-to-speech interaction with interruption and tool calls recorded straight into your chat log.
- Run Night Shift jobs on your repositories inside isolated git worktrees, backed by a local SQLite memory store and MCP tool pool.
- Customize the interface with photo wallpapers, adjustable glass opacity, color palettes, and light or dark mode.

JoeBro needs macOS 26 or later on Apple Silicon and ships as a signed, notarized disk image or through a shell install script. The developer says there is no account, no JoeBro server, and no telemetry, so files, keys, and memory stay local unless you connect a cloud API. An iPhone companion pairs over your local network or Tailscale using a local token.
