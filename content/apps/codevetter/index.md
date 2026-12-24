---
name: "CodeVetter"
summary: "Desktop, CLI and MCP tool that checks agent-written code by running builds, tests and browser checks locally."
category: "Developer tools"
tags:
  - coding-agents
  - testing
  - local-first
  - mcp
repository: "https://github.com/Codevetter/codevetter"
website: "https://codevetter.com"
license: "MIT"
licenseUrl: "https://github.com/Codevetter/codevetter/blob/main/LICENSE"
download: "https://github.com/Codevetter/codevetter/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Codevetter/codevetter"
  - "https://github.com/Codevetter/codevetter/blob/main/LICENSE"
  - "https://github.com/Codevetter/codevetter/releases/latest"
  - "https://codevetter.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Codevetter/codevetter/main/apps/macos/CodeVetter/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png"
    credit: "Sarthak Agrawal"
    license: "MIT; upstream app icon, trademarks retained"
---

When a coding agent edits your repo, run CodeVetter to execute builds, tests, and browser or API checks instead of relying on another model reading the diff. It ships as a native Mac app, a CLI, and an MCP server backed by a local Rust engine and SQLite database.

Reviews store versioned JSON receipts tied to exact Git commits, track findings by severity, and build copyable Markdown handoff reports listing fixed, reproduced, and unchecked items. QuickReview also derives revalidation checklists for fixed findings, History indexes past Claude or Codex sessions, and the commit-intent debugger inspects recent commits for risks. Some areas remain prototypes, including fixture-backed synthetic user QA and static commit analysis that lacks a full execution timeline.

It requires an Apple silicon Mac running macOS 14 or later. The release DMG is Developer ID signed and notarized, while the in-app Sparkle update path is still unverified, so manual replacement is advised for updates. CLI runs of the standalone sample require Git and Node.js 24 or later, and tests execute with your local user permissions.

Local checks stay on your machine with no account required. Repository commands can access the network, and external AI reviews send prompts, diffs, and code context to Anthropic, OpenAI, or OpenRouter using API keys you supply.
