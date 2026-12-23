---
name: "Ditto"
summary: "Runs OpenCode, Claude Code, Codex and other coding agents in one window, next to chat with local or hosted models."
category: "AI"
tags:
  - "coding-agents"
  - "claude-code"
  - "ai-client"
  - "local-ai"
  - "chat"
  - "code-review"
repository: "https://github.com/JayDev-27/claude-desktop-ditto"
website: "https://jaydev-27.github.io/claude-desktop-ditto/"
license: "MIT"
licenseUrl: "https://github.com/JayDev-27/claude-desktop-ditto/blob/main/LICENSE"
download: "https://github.com/JayDev-27/claude-desktop-ditto/releases/latest"
freeDownload: true
macos: "12"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/JayDev-27/claude-desktop-ditto"
  - "https://jaydev-27.github.io/claude-desktop-ditto/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/JayDev-27/claude-desktop-ditto/releases/download/v0.1.0/Ditto_0.1.0_aarch64.dmg
    credit: Ditto Desktop contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ditto puts a window around the coding agents you would otherwise run in Terminal. Open a project, choose OpenCode, Claude Code, Codex, DeepSeek Harness or its own Ditto Code, and type a task. Tool steps, a live task list and the diff appear as the agent works.

Reviewing is the part it handles with most care. Comment on lines in the diff and send the comments back as a review, or restore the code to how it was before any message. A short recap closes each turn and asks one question when a decision is yours.

- Chat is separate from Code and connects to Ollama, LM Studio, OpenRouter, Gemini, DeepSeek and other providers.
- OpenCode's free models work without an account. Claude Code and Codex use your own subscriptions.
- Sessions can run on an SSH server or a GitHub Codespace.
- Dictation is transcribed on the Mac, and replies can be read aloud.

Ditto installs the agents you pick from its settings, but it does not include a model. With a hosted provider your prompts and project files go to that company; with Ollama or LM Studio they stay on the Mac. A bypass mode lets an agent act without asking, so leave it off for code you care about.

This is version 0.1.0, and features described on the website may only exist in the source so far. The project is independent of Anthropic and OpenAI. The disk image is for Apple silicon and macOS 12 or later. It is ad-hoc signed, not notarized, and macOS will warn you the first time.
