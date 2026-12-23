---
name: "Syntha"
summary: "Starts a local language model server from the menu bar, downloads models and points coding agents at it."
category: "AI"
tags:
  - local-ai
  - language-models
  - menu-bar
  - coding-agents
  - monitoring
alternativeTo:
  - lm-studio
repository: "https://github.com/kotuke/syntha"
website: "https://github.com/kotuke/syntha"
license: "MIT"
licenseUrl: "https://github.com/kotuke/syntha/blob/main/LICENSE"
download: "https://github.com/kotuke/syntha/releases/latest"
macos: "12"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/kotuke/syntha"
  - "https://github.com/kotuke/syntha/blob/main/LICENSE"
  - "https://github.com/kotuke/syntha/releases/tag/v0.9.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kotuke/syntha/blob/main/docs/images/icon.png
    credit: Syntha contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pick a model in Syntha's menu bar panel, press Start, and your Mac serves it to other apps at a local address. The panel shows whether the server is loading, ready or answering, along with memory use, tokens per second and a chart of the last 20 requests.

Syntha does not run models itself. It controls one of two engines, Splash or llama.cpp, and offers to install and update them through Homebrew.

Models come from Hugging Face. As you type a name, the app suggests repositories, lists the variants with their sizes and warns when one will not fit in memory. Downloads can be paused and continue beside a running server. Deleting a model tells you first how much space it frees.

One click opens Claude Code, Codex, OpenCode or Pi in a terminal, already connected to the local server. The button stays off when the model's context is too small for that agent.

LM Studio covers the same ground with a chat window included. Syntha has none; it expects you to use the server from an agent or another app.

- The server listens on this Mac only, unless you allow network access with an API key.
- An optional alert warns you when the Mac runs hot.
- The interface is in eight languages, including Arabic with a right-to-left layout.

The app was called Lumilo before version 0.6.0. It declares macOS 12 as its minimum, but the Splash engine needs macOS 26.4 or later. The build is for Apple silicon and is notarized by Apple.
