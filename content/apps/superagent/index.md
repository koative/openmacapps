---
name: "Superagent"
summary: "Runs Claude Code, Codex or Antigravity chats next to a built-in browser and iOS Simulator, each in its own git worktree."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - worktrees
  - browser
  - simulators
  - agents
repository: "https://github.com/pungme/superagent-desktop"
website: "https://superagent.computer"
license: "MIT"
licenseUrl: "https://github.com/pungme/superagent-desktop/blob/main/LICENSE"
download: "https://github.com/pungme/superagent-desktop/releases/latest"
macos: "12"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/pungme/superagent-desktop"
  - "https://github.com/pungme/superagent-desktop/blob/main/LICENSE"
  - "https://github.com/pungme/superagent-desktop/releases/tag/v2.1.3"
  - "https://superagent.computer"
assets:
  - path: ./assets/icon.png
    source: https://github.com/pungme/superagent-desktop/blob/main/app/build/icon.png
    credit: Superagent contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Superagent gives a coding agent a window to work in. Each project is a chat beside a real browser, signed in to the sites you already use, so you ask for a change and watch the page update next to it. The agent can start a local dev server itself. For iPhone apps, Superagent streams the iOS Simulator into the same window, and you can tap and swipe through it there.

The work runs on agents you already have: Claude Code, Codex or Antigravity, chosen per chat and signed in with your own subscription. Superagent can install them on first launch and has no model of its own. Every chat works in its own copy of the project on its own branch, so parallel chats do not collide. Up to eight chats fit side by side in one window.

A Conductor mode adds one main chat that starts and briefs an agent for each task, tracks them as cards grouped by status, and turns their questions into buttons. Merging, releasing or anything destructive waits for your approval. A companion iPhone app follows the same chats through an encrypted relay once you pair a phone.

Superagent is an Electron app for Apple silicon Macs, with macOS 12 as the bundle's minimum. Xcode is needed only for the simulator. Version 2.1.3 is signed and notarized and updates itself.
