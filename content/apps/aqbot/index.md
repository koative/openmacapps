---
name: "AQBot"
summary: "A desktop AI workspace combining multi-provider chat, coding agents, knowledge bases, MCP tools and a local API gateway."
category: "AI"
tags:
  - chat
  - ai-client
  - model-providers
  - agents
  - cross-platform
repository: https://github.com/AQBot-Desktop/AQBot
website: https://app.aqbot.top
license: "AGPL-3.0"
licenseUrl: https://github.com/AQBot-Desktop/AQBot/blob/main/LICENSE
download: https://github.com/AQBot-Desktop/AQBot/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/AQBot-Desktop/AQBot
  - https://github.com/AQBot-Desktop/AQBot/blob/main/LICENSE
  - https://github.com/AQBot-Desktop/AQBot/releases
  - https://app.aqbot.top
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/AQBot-Desktop/AQBot/main/src-tauri/icons/icon.icns
    credit: "AQBot contributors"
    license: "AGPL-3.0 repository asset; trademarks retained"
---

Connect OpenAI, Claude, Gemini, DeepSeek, Qwen, or OpenAI-compatible endpoints to compare replies side by side, branch threads, and keep multiple message versions. You can set base URLs, headers, and proxy rules per provider, and import data from ChatGPT exports, Cherry Studio, or Kelivo backups.

Switch any chat into agent mode to read and edit files or run commands in a chosen folder. That folder is only a starting directory, not a filesystem sandbox, so ask-each-time approval is safer than auto-accept or full access. A separate workbench runs external coding agents over the Agent Client Protocol, including Codex, Claude Agent, Gemini CLI, Cline, and OpenCode.

Local features include a sqlite-vec knowledge base, reusable roles, and skills across AQBot, Codex, Claude, and Agents folders. AQBot runs Model Context Protocol servers over stdio, SSE, or StreamableHTTP, plus built-in fetch and file-search tools. Its local API gateway exposes configured providers as OpenAI, Claude, or Gemini endpoints with keys, TLS, and request logs.

Mac builds ship for Apple silicon and Intel. They are signed and notarized with Apple Developer ID. The text-selection toolbar needs Accessibility access in System Settings.

State lives in `~/.aqbot/` and files in `~/Documents/aqbot/`. API keys are encrypted using AES-256 and a local master key. Backups use a local folder, WebDAV, or S3-compatible storage, while requests to model providers, search tools, role or skill marketplaces, and update checks go over the network.
