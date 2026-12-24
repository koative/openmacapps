---
name: "KinetAios"
summary: "Local-first desktop dashboard that runs Claude Code, Codex and a built-in ReAct engine side by side, with MCP and memory."
category: "AI"
tags:
  - coding-agents
  - claude-code
  - local-first
  - agents
repository: "https://github.com/phinn/KinetAios"
website: "https://phinn.github.io/KinetAios/"
license: "GPL-3.0"
licenseUrl: "https://github.com/phinn/KinetAios/blob/main/LICENSE"
download: "https://github.com/phinn/KinetAios/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/phinn/KinetAios"
  - "https://github.com/phinn/KinetAios/blob/main/LICENSE"
  - "https://github.com/phinn/KinetAios/releases"
  - "https://phinn.github.io/KinetAios/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/phinn/KinetAios/main/build/appicon-1024.png"
    credit: "KinetAios contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Press Cmd+Alt+Space from any app to open KinetAios's quick panel, while the main window runs AI coding sessions side by side. It runs Claude Code, Codex, and built-in Direct engines in one window, with a per-session model choice, and separate tabs handle chat, project files, and Git diffs. Project rules live in KinetAios.md. AGENTS.md and CLAUDE.md are also auto-injected.

Long-term memory stays in local SQLite. Long-term memory carries context across engines and restarts, with JSON import and export. The Direct engine connects to local MCP servers over stdio, and an optional HTTP+SSE MCP server stays off by default. It adds Cmd+K search across sessions, branching, cross-engine pipelines, and built-in tools for shell commands, screenshots, and macOS computer use via cliclick.

GitHub publishes unsigned Apple silicon and Intel disk images, so macOS Gatekeeper warns on first launch and you must allow the app manually. Building from source requires Node.js 18 or later and network access to compile `better-sqlite3`. A paid Mac App Store listing also exists alongside the free GPL-3.0 repository.

KinetAios needs no account. KinetAios uses no relay server. Your own API key is the only credential, stored encrypted in macOS Keychain, and a privacy gate watches for sensitive data leaving the machine. Direct sessions use your configured OpenAI-compatible or Anthropic endpoint, and update checks against GitHub Releases appear on the About page.
