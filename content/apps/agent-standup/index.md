---
name: "Agent Standup"
summary: "Turns Claude Code, Codex and Mistral Vibe sessions into an animated video call that shows who is working and who needs you."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - agents
  - visualization
  - usage-tracking
  - menu-bar
  - cross-platform
repository: "https://github.com/Atoll92/agent-standup"
website: "https://agent-standup.com"
license: "MIT"
licenseUrl: "https://github.com/Atoll92/agent-standup/blob/main/LICENSE"
download: "https://github.com/Atoll92/agent-standup/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Atoll92/agent-standup"
  - "https://github.com/Atoll92/agent-standup/blob/main/LICENSE"
  - "https://github.com/Atoll92/agent-standup/releases/tag/v1.54.0"
  - "https://agent-standup.com"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Agent Standup showing coding agents as cartoon characters on a video call, with an agent list and a replay timeline."
    source: "https://github.com/Atoll92/agent-standup/blob/15689e2d26a852c1dd8924cf939063eee8b2ccd7/docs/media/hero.jpg"
    credit: "Agent Standup contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Atoll92/agent-standup/blob/main/desktop/icon.icns
    credit: Atoll92
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/Atoll92/agent-standup/blob/15689e2d26a852c1dd8924cf939063eee8b2ccd7/docs/media/hero.jpg"
    credit: "Agent Standup contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
icon: ./assets/icon.png
---

Agent Standup reads the session files that Claude Code, Codex, Mistral Vibe and Claude's Cowork tab already write, and plays your newest session as a live team call. The lead agent and each sub-agent sit at small desks. Whoever is speaking gets the spotlight, and a working agent shares its screen: a terminal with the real command output, or an editor with the file it reads or the diff it applies.

Lines are spoken by a small speech model on your Mac after a one-time install, with mouths that follow the voice. Until then the characters babble.

- Token counts appear per agent and per model, read from the session files.
- Badges flag a command running over a minute, an agent gone quiet, failed tool calls and repeated work.
- A tree shows the lead, its sub-agents and their sub-agents with status and the current action.
- Replay scrubs through any past session and ends with a recap of tool calls, commands and changed files.
- Video export records the call as MP4 with voices and subtitles, and can hide code and file names.

Since it only reads local files, it uses no tokens, except when you hold the call in another language or turn on the agents' jokes. Those features call Claude.

The Mac app has a window and a menu bar indicator, and notifies you when a session waits for an answer. It needs macOS 13 or later, with separate downloads for Apple silicon and Intel. The app carries no Developer ID signature, so the first launch needs Open Anyway in Privacy and Security settings. The same view also runs as a VS Code extension or from `npx`. The interface comes in eleven languages, including English, French, Chinese and Japanese. An optional paid pack of hand-drawn characters supports the artist; no feature depends on it.
