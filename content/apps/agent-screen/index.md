---
name: "Agent Screen"
summary: "Gives each AI agent its own virtual display to run Mac apps on, while you keep your mouse, keyboard and desktop."
category: "AI"
tags:
  - "computer-use"
  - "agents"
  - "coding-agents"
  - "mcp"
  - "displays"
  - "menu-bar"
repository: "https://github.com/Fanzzzd/agent-screen"
website: "https://agentscreen.app"
license: "MIT"
licenseUrl: "https://github.com/Fanzzzd/agent-screen/blob/main/LICENSE"
download: "https://github.com/Fanzzzd/agent-screen/releases/latest"
freeDownload: true
macos: "15"
arch: "apple-silicon"
notarized: true
homebrew: "fanzzzd/agent-screen/agent-screen"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Fanzzzd/agent-screen"
  - "https://agentscreen.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Fanzzzd/agent-screen/releases/download/v0.1.62/AgentScreen-0.1.62.dmg
    credit: fanzzzd
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Agent Screen creates a separate virtual display for every AI agent session and lets the agent open, click and type in your real apps there. Your own screen, pointer and keyboard stay free. Hover over the menu bar icon to see every agent display live, or click into one to take over; the agent waits until you hand it back.

It connects over MCP. A button in Settings configures the clients it finds, such as Claude Code, Codex, Cursor, Gemini CLI and VS Code. After that you ask the agent to use Agent Screen for a task.

- A session can have up to four displays, and agents that need the same app take turns.
- When an agent is stuck or wants confirmation, a card appears under the menu bar.
- Sessions can be recorded to MP4 with app audio.
- Android devices, iPhones and the iOS Simulator can be attached as displays too.

Three modes decide how far an agent may go. Ask is the default. Auto waits until you have been idle, and YOLO acts at once and can briefly lock your input, with ⌃⌥⌘. as the way out.

This is no sandbox. Agents run as your macOS user, with your logins and files, so use a virtual machine if you need isolation. The app needs Accessibility and Screen Recording access and relies on private macOS interfaces that an update may break. Copy, paste and undo shortcuts do not work on an agent display.

Releases are still numbered 0.1 and appear often. The build is notarized, for Apple silicon and macOS 15 or later.
