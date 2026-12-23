---
name: "MLX Stack"
summary: "Serves local text and image models to coding agents and forecasts the memory each one will need."
category: "AI"
tags:
  - "local-ai"
  - "menu-bar"
  - "image-generation"
  - "coding-agents"
  - "language-models"
alternativeTo:
  - "lm-studio"
repository: "https://github.com/mukhanov/mlx-stack"
website: "https://mukhanov.github.io/mlx-stack/"
license: "MIT"
licenseUrl: "https://github.com/mukhanov/mlx-stack/blob/main/LICENSE"
download: "https://github.com/mukhanov/mlx-stack/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/mukhanov/mlx-stack"
  - "https://github.com/mukhanov/mlx-stack/releases/tag/v0.2.2"
  - "https://mukhanov.github.io/mlx-stack/"
  - "https://github.com/mukhanov/mlx-stack/blob/main/README.md"
  - "https://github.com/mukhanov/mlx-stack/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/mukhanov/mlx-stack/blob/main/Resources/MLX%20Stack.icns", "credit": "MLX Stack contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Before MLX Stack loads a model, it shows how much memory the model will take and whether your Mac can spare it. Then it starts the model and offers it to other programs through OpenAI and Anthropic style addresses on localhost.

Language models run through MLX or llama.cpp, and image models through MFLUX. Four windows divide the work:

- Monitor plots speed, context use, CPU, memory and swap while a model answers.
- Models rates what is available against your hardware and handles downloads.
- Studio creates and edits images, with reference pictures and masks.
- Tools holds launch commands and settings for each coding agent.

Setting up an agent is the part that saves typing. After you approve, the app backs up and rewrites the configuration of Claude Code, OpenCode or pi so it points at the local model. LM Studio has a chat window of its own; MLX Stack expects you to talk to the model through an agent.

The first launch downloads Python and its libraries into a hidden folder in your home directory, and image support adds about 210 MB when you first need it. Everything listens on this Mac only. The two model servers accept requests without a key, though, so any program on the Mac can use them. Some image models forbid commercial use, and the catalog shows each license.

It needs Apple silicon and macOS 14 or later. The app is ad-hoc signed and not notarized. Its instructions, and its own Homebrew cask, clear the quarantine flag from the whole app, which skips Gatekeeper's check.
