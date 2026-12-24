---
name: "macai"
summary: "Chats with ChatGPT, Claude, Gemini, Grok, Ollama and other OpenAI-compatible services in one Mac window."
category: "AI"
tags:
  - ai-client
  - chat
  - native
  - local-ai
alternativeTo:
  - chatgpt
repository: https://github.com/Renset/macai
website: https://macai.chat
license: "Apache-2.0"
licenseUrl: https://github.com/Renset/macai/blob/main/LICENSE.md
download: https://github.com/Renset/macai/releases
macos: "14"
arch: both
notarized: true
homebrew: "macai"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Renset/macai
  - https://github.com/Renset/macai/blob/main/LICENSE.md
  - https://github.com/Renset/macai/releases
  - https://formulae.brew.sh/cask/macai
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Renset/macai/main/macai/Assets.xcassets/AppIcon.appiconset/macai_256.png
    credit: "macai contributors (Renset)"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Add an API service in macai, pick a model, and you can chat with it in a Mac window instead of a browser tab. Each chat can use a different provider, so one can go to Claude while another stays on a model running locally.

It connects to OpenAI, Anthropic, Google Gemini, xAI, Perplexity, OpenRouter, Ollama and most other OpenAI-compatible APIs. Where a model supports it, you can attach images or PDFs, generate images, search the web and read the model's reasoning. Reusable assistant personas and chat import and export are built in.

Compared with ChatGPT's own service, you reach OpenAI models here with an API key, billed by the provider rather than through macai. Other cloud providers need their own keys too. To avoid paying for tokens, you can install Ollama separately, pull a model and add it as a service.

Chats, messages and settings can sync between your devices through iCloud. The developer says macai has no telemetry or usage tracking of its own, though Apple may collect anonymized data when sync is on. Messages sent to a cloud model go to that provider.

macai requires macOS 14 or later. The universal build runs on Apple silicon and Intel, is notarized, and can also be installed with `brew install --cask macai`.
