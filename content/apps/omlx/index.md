---
name: "oMLX"
summary: "Runs local language models as an OpenAI and Anthropic compatible server, controlled from the menu bar."
category: "AI"
tags:
  - "local-ai"
  - "language-models"
  - "menu-bar"
  - "coding-agents"
  - "apple-silicon"
alternativeTo:
  - "lm-studio"
repository: "https://github.com/jundot/omlx"
website: "https://omlx.ai"
license: "Apache-2.0"
licenseUrl: "https://github.com/jundot/omlx/blob/main/LICENSE"
download: "https://github.com/jundot/omlx/releases/latest"
homebrew: "omlx"
freeDownload: true
macos: "15"
arch: "apple-silicon"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jundot/omlx"
  - "https://github.com/jundot/omlx/releases/tag/v0.8.8"
  - "https://omlx.ai"
  - "https://github.com/jundot/omlx/blob/main/README.md"
  - "https://github.com/jundot/omlx/blob/main/LICENSE"
assets: [{"path": "./assets/icon.svg", "source": "https://github.com/jundot/omlx/blob/main/docs/images/icon-rounded-light.svg", "credit": "oMLX contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.svg
---

oMLX turns an Apple silicon Mac into a model server and puts its controls in the menu bar. Choose a folder of MLX models or download one from the dashboard, start the server, and any client that speaks the OpenAI or Anthropic API can use it on localhost.

Its cache is the main reason to pick it. oMLX keeps processed prompts in memory and moves older blocks to the SSD. A long conversation that returns with the same beginning is read back from disk, even after a restart. Coding agents benefit most, because they resend the same context with every request.

- Text, vision, OCR, embedding and reranking models can be loaded together. The least recently used one is unloaded when memory runs low, and models you pin stay loaded.
- A web dashboard covers downloads, chat, benchmarks and settings for each model.
- One click writes the configuration for Codex, OpenCode, Copilot and several other agents.
- The menu bar app keeps local usage history and restarts the server after a crash.

LM Studio puts a chat window at the center. In oMLX the server comes first, and its chat page opens in a browser.

Plan for large files: the disk image is about 400 MB before you add a model. The app needs macOS 15 or later on Apple silicon, with one download for Sequoia and another for macOS 26 and 27. The project says its app is signed and notarized. It also places a small `omlx` command in a hidden folder in your home directory, so Terminal and Shortcuts can control the same server. Opening the server to other machines requires an API key.
