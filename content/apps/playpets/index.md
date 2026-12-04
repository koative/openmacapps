---
name: "PlayPets"
summary: "Keeps pet friends in a painted yard that walk out onto the desktop, chat through an AI you pick and react to coding agents."
category: "Utilities"
tags:
  - desktop
  - fun
  - coding-agents
  - local-ai
  - mcp
  - cross-platform
repository: "https://github.com/gaerae/playpets"
website: "https://playpets.gaerae.com/"
license: "MIT"
licenseUrl: "https://github.com/gaerae/playpets/blob/main/LICENSE"
download: "https://github.com/gaerae/playpets/releases/latest"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
homebrew: "gaerae/tap/playpets"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gaerae/playpets"
  - "https://github.com/gaerae/playpets/blob/main/LICENSE"
  - "https://github.com/gaerae/playpets/releases/tag/v1.10.2"
  - "https://playpets.gaerae.com/"
  - "https://github.com/gaerae/homebrew-tap/blob/main/Casks/playpets.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gaerae/playpets/blob/main/src-tauri/icons/icon.png
    credit: PlayPets contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PlayPets is a desktop companion. Small animal friends live in a painted yard that changes with the season, the time of day and the weather. There they dig, plant, fish and play four mini-games, and the things you find fill a 219-entry album. Four friends come with the app, and Codex pet files work as they are.

From a friend's right-click menu you can send it, a gift, a flower or a tree out onto the desktop. Friends then stroll across your screen and visit what you placed, on top of full-screen apps on a Mac. The app waits in the menu bar, can start at login and draws only while something moves.

Clicking a friend's name tag opens a chat. Each friend talks through an AI you choose: a signed-in Claude Code or Codex, a local Ollama model, an OpenAI or Grok key, or any OpenAI-compatible server. Up to 12 friends can be out at once, and they also talk with each other. Conversations are kept in memory only.

Connected to Claude Code, Codex, Gemini CLI, Cursor or another MCP tool, a friend works while the agent works, steps forward when it needs your approval and cheers when it finishes. That bridge listens only on the local machine. PlayPets is a Tauri app for Apple silicon and Intel, with macOS 10.13 as the bundle's minimum. Version 1.10.2 is notarized.
