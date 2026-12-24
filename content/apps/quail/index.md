---
name: "Quail"
summary: "A menu bar server for running local GGUF and MLX language models on Apple silicon, with an OpenAI-compatible API."
category: "AI"
tags:
  - local-ai
  - menu-bar
  - language-models
  - native
repository: "https://github.com/adatoo/quail"
website: "https://quail-ai.app/"
license: "MIT"
licenseUrl: "https://github.com/adatoo/quail/blob/main/LICENSE"
download: "https://github.com/adatoo/quail/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/adatoo/quail"
  - "https://github.com/adatoo/quail/blob/main/LICENSE"
  - "https://github.com/adatoo/quail/releases/latest"
  - "https://quail-ai.app/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/adatoo/quail/main/Quail/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Arif Datoo"
    license: "MIT; upstream app icon, trademarks retained"
---

Start a local language model server from the menu bar, then point tools like Claude Code, Codex, or Continue at it. Quail keeps one shared model folder for GGUF and MLX weights and can keep your Mac awake during inference, even with the lid closed on power.

- Quail server runs llama.cpp for GGUF and Apple's MLX for MLX models, with llama.cpp's `llama-server` bundled as a GGUF fallback.
- Before you download a model, Quail rates whether it fits your Mac, estimates its speed, and labels context size and KV cache fit.
- Browse a curated catalog, memory-based picks, MLX models, Hugging Face GGUF repositories, and models already saved by other apps.
- Copy-ready setup includes a test button for editors and clients. Quail speaks OpenAI Chat Completions, Responses, Embeddings, and Anthropic Messages, and reranks search results.
- The `quail` command handles pulling models, terminal chat, launching Claude, checking logs, and running repeatable benchmarks.

There is no built-in chat window, though the server opens a chat page in your browser and `quail chat` works in the terminal. Agents, image generation, and audio generation are absent.

Quail requires macOS 14 Sonoma or later on Apple silicon. The signed, notarized build installs via Homebrew or DMG and updates itself. It listens only on your Mac by default, requires an API key, works offline after model downloads, and has no cloud account or telemetry.
