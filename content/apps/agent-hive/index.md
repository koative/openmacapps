---
name: "Agent Hive"
summary: "Runs Claude Code, Codex, Gemini CLI and Cursor Agent side by side on schedules or triggers, and chains them into review teams."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - agents
  - automation
  - git
repository: "https://github.com/ericwang915/agent-hive"
website: "https://ericwang915.github.io/agent-hive/"
license: "MIT"
licenseUrl: "https://github.com/ericwang915/agent-hive/blob/main/LICENSE"
download: "https://github.com/ericwang915/agent-hive/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: "ericwang915/tap/agent-hive"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ericwang915/agent-hive"
  - "https://github.com/ericwang915/agent-hive/blob/main/LICENSE"
  - "https://github.com/ericwang915/agent-hive/releases/latest"
  - "https://github.com/ericwang915/homebrew-tap"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Agent Hive showing agent squads as honeycomb cells, with a sidebar of chats and a detail card for the selected agent."
    source: "https://github.com/ericwang915/agent-hive/blob/aa05098b0e3c8669b4db3d7cc0ff454a8fed38dc/docs/honeycomb.png"
    credit: "Agent Hive contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ericwang915/agent-hive/blob/main/icon.png
    credit: Agent Hive contributors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/ericwang915/agent-hive/blob/aa05098b0e3c8669b4db3d7cc0ff454a8fed38dc/docs/honeycomb.png"
    credit: "Agent Hive contributors"
    license: "MIT (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Agent Hive puts the coding-agent command-line tools you already use into one window and lets them work as a team. Each agent is a bee. You pick a folder and an engine, such as Claude Code, Codex, Gemini CLI, Antigravity, DeepSeek Harness, Cursor Agent or any command that takes a prompt. Then you talk to it, or give it a prompt and a schedule.

Bees can run once, daily, weekly or every few minutes, or wait for an event such as new commits, a GitHub pull request or comment, a CI failure or another bee finishing. Runs missed while the Mac slept are caught up the same day.

- Drag one bee onto another to build a relay of up to six, where a reviewer sends findings back to the writer for up to three rounds.
- A lead agent called Queen picks bees for a request in a group chat, dispatches the work and sums up the results.
- Each bee has its own chat with streamed replies, inline diffs, cost per round, and commit, push and pull request buttons.
- A daily budget holds back automatic runs once spending reaches it.
- Overnight helper bees turn the day's conversations into memory notes and reusable skills.

The app uses the CLIs and logins already on your Mac, including Claude or ChatGPT subscriptions, and stores no API keys. You need at least one of those CLIs on your PATH, plus git for diffs and commits. It requires macOS 12 or later, with separate downloads for Apple silicon and Intel. Both are notarized by Apple, and the app updates itself from GitHub releases.
