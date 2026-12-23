---
name: "Native AI Coordinator"
summary: "Hands parts of one task to the AI apps you are signed in to and passes the results between them as files."
category: "AI"
tags:
  - agents
  - automation
  - coding-agents
  - browser
  - research
repository: "https://github.com/hejiaz/native-ai-coordinator"
website: "https://github.com/hejiaz/native-ai-coordinator"
license: "Apache-2.0"
licenseUrl: "https://github.com/hejiaz/native-ai-coordinator/blob/main/LICENSE"
download: "https://github.com/hejiaz/native-ai-coordinator/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/hejiaz/native-ai-coordinator"
  - "https://github.com/hejiaz/native-ai-coordinator/blob/main/LICENSE"
  - "https://github.com/hejiaz/native-ai-coordinator/releases/tag/v0.2.0"
  - "https://github.com/hejiaz/native-ai-coordinator/blob/main/docs/getting-started.md"
  - "https://github.com/hejiaz/native-ai-coordinator/blob/main/docs/providers.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hejiaz/native-ai-coordinator/blob/main/native-ai/apps/desktop/build/icon/icon.icns
    credit: Native AI Coordinator contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Describe a task once, and Native AI Coordinator splits it among the AI services you already use. One of them acts as the planner. It gives a piece of work to another, reads the answer, and decides what happens next until the task is finished.

For example, Gemini can gather sources, Claude can write the draft, and Grok can review it. Results are saved in a folder you choose, and the next service receives the exact file.

The app reaches the services in two ways:

- ChatGPT, Claude, Gemini, Grok, Kimi, GLM and DeepSeek are operated in Google Chrome, where you are signed in.
- Claude Code, Codex and Antigravity run directly on the Mac.

No API key is needed, and free plans work within their limits. The chats appear in your account as normal conversations, so you can open and continue them.

This approach has risks. Operating a website automatically can conflict with a provider's terms, and the app shows which ones; an account could be restricted. The project limits itself to personal, non-commercial use. When a provider changes its page, that service stops working until an update arrives.

Setup takes more steps than usual. The Chrome extension comes inside the app, and you load it by turning on Chrome's developer mode. The extension then controls the pages of those services in your signed-in browser.

An iPhone can start and follow tasks through your own Tailscale network. Version 0.2.0 is for Apple silicon with macOS 13 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch.
