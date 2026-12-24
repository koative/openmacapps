---
name: "Higgs"
summary: "Local LLM server for Apple silicon with OpenAI and Anthropic compatible APIs, a model router and a desktop console."
category: "AI"
tags:
  - local-ai
  - language-models
  - model-providers
  - developer-utilities
alternativeTo:
  - lm-studio
repository: "https://github.com/panbanda/higgs"
website: "https://github.com/panbanda/higgs"
license: "MIT"
licenseUrl: "https://github.com/panbanda/higgs/blob/main/LICENSE"
download: "https://github.com/panbanda/higgs/releases"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/panbanda/higgs"
  - "https://github.com/panbanda/higgs/blob/main/LICENSE"
  - "https://github.com/panbanda/higgs/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/panbanda/higgs/blob/main/apps/desktop/src-tauri/icons/icon.icns"
    credit: "Higgs contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Point Claude Code, Aider, or an OpenAI or Anthropic client at localhost port 8000, and Higgs serves local MLX models alongside remote providers through one endpoint. If you are weighing it against LM Studio, Higgs is MIT-licensed and ships as a single Rust binary with no Python runtime.

Higgs runs on Apple silicon Macs only. Prebuilt releases do not support Intel. The desktop app bundle is not notarized, so right-click and choose Open on first launch, or clear its quarantine flag. Unless you install via the Homebrew CLI formula, you must install the separate hf CLI to download Hugging Face models. Note also that routing does not fail over or retry requests if a remote provider goes down.

The server exposes OpenAI chat, completions, Responses, and embeddings endpoints plus Anthropic messages, translating between formats. It supports continuous batching, prefix KV caching, tool calling, JSON schema or regex constraints, and MCP servers over stdio or Streamable HTTP. You can load models on demand, pin key ones, set idle timeouts, and enforce memory guards.

You can keep inference local. You can also configure remote provider routes, download models with hf, and enable the optional web search and fetch endpoints, which are off by default. Source builds need Rust 1.91 or later and the Xcode Command Line Tools.
