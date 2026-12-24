---
name: "Ayna"
summary: "SwiftUI chat app for macOS, iOS and watchOS that uses your own keys for several AI providers, with MCP tools and memory."
category: "AI"
tags:
  - chat
  - language-models
  - native
  - cross-platform
alternativeTo:
  - chatgpt
repository: "https://github.com/sozercan/ayna"
website: "https://github.com/sozercan/ayna"
license: "MIT"
licenseUrl: "https://github.com/sozercan/ayna/blob/main/LICENSE"
download: "https://github.com/sozercan/ayna/releases/latest"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sozercan/ayna"
  - "https://github.com/sozercan/ayna/blob/main/LICENSE"
  - "https://github.com/sozercan/ayna/releases/latest"
  - "https://github.com/sozercan/ayna/releases/tag/v0.4.0"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sozercan/ayna/main/Sources/Ayna/App/Assets.xcassets/ayna.appiconset/ayna.png"
    credit: "ayna contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Send a single prompt to several AI models at once and compare their streamed answers side by side. Built with SwiftUI for macOS, iOS, and watchOS, Ayna connects to OpenAI, Anthropic, Azure OpenAI, Apple Intelligence, and OpenAI-compatible servers including local Ollama instances.

Unlike ChatGPT, Ayna is open source under the MIT license and works with local endpoints without an API key. Built-in web search uses DuckDuckGo when Tavily is unconfigured and falls back to it if Tavily fails.

- Model Context Protocol (MCP) tools expand what models can do, with agent permissions controlling access.
- A memory feature stores facts across chats using natural language, and conversations export to Markdown or PDF.
- Image generation works with models like `gpt-image-1`, alongside an Apple Watch companion that syncs conversations.
- Keyboard shortcuts cover daily navigation, with `Cmd+N` for a new chat and `Enter` to send.

Ayna requires macOS 26.0 or newer. It runs on both Apple silicon and Intel Macs. You need an API key for OpenAI, Anthropic, or Azure OpenAI, while local models run without a key. Keys stay in the system Keychain, conversations are encrypted on disk, and the developer says there is no telemetry. Direct downloads are not notarized, so clear quarantine with `xattr -dr com.apple.quarantine /Applications/Ayna.app` or install via Homebrew.
