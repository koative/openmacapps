---
name: "ThinkWatch Lite"
summary: "Routes Claude Code, Codex and other AI clients through a local gateway that logs costs and filters risky replies."
category: "AI"
tags:
  - coding-agents
  - model-providers
  - routing
  - privacy
  - cross-platform
repository: https://github.com/ThinkWatchProject/ThinkWatch-Lite
website: https://thinkwat.ch/lite/
license: "MIT"
licenseUrl: https://github.com/ThinkWatchProject/ThinkWatch-Lite/blob/main/LICENSE
download: https://github.com/ThinkWatchProject/ThinkWatch-Lite/releases
macos: "12"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ThinkWatchProject/ThinkWatch-Lite
  - https://github.com/ThinkWatchProject/ThinkWatch-Lite/blob/main/LICENSE
  - https://github.com/ThinkWatchProject/ThinkWatch-Lite/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ThinkWatchProject/ThinkWatch-Lite/main/src-tauri/icons/icon.icns
    credit: "ThinkWatch"
    license: "MIT; upstream project icon, trademarks retained"
---

Before an AI coding client sends a prompt to a relay or model provider, you can route it through ThinkWatch Lite on your Mac. You connect clients such as Claude Code, Codex, Zed, or Aider once, with the original config backed up and restorable, and switch upstreams or models inside the gateway.

The Mac release runs only on Apple silicon Macs with macOS 12 or later. The binary is not signed by Apple. Your first launch requires an extra step to open it. There is no Intel Mac build.

Routing rules match on model, tools, images, or extended thinking, with automatic failover before a reply starts and session stickiness for prompt caching. Every request is logged with its route, API format conversion, and calculated cost, and you can replay a request against another upstream to compare outputs.

Security filters start in monitor mode and can swap API keys, private keys, or JWTs for placeholders before requests leave. They also cut off tool calls that download code or read credentials, strip hidden instructions, and scan MCP servers, skills, and hooks. The developer says no telemetry is sent. Requests go only to your configured upstreams, and the app can also connect to a remote Linux core over an encrypted channel.
