---
name: "Sikemux"
summary: "Runs Claude Code, Codex, OpenCode and other coding agents side by side in one workspace with terminals, a browser and Git."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - claude-code
  - terminal
  - worktrees
  - notch
  - cross-platform
repository: "https://github.com/nodelike/sikemux"
website: "https://sikemux.com"
license: "MIT"
licenseUrl: "https://github.com/nodelike/sikemux/blob/main/LICENSE"
download: "https://github.com/nodelike/sikemux/releases/latest"
macos: "11"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "nodelike/tap/sikemux"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/nodelike/sikemux"
  - "https://github.com/nodelike/sikemux/blob/main/LICENSE"
  - "https://github.com/nodelike/sikemux/releases/tag/v0.6.4"
  - "https://sikemux.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nodelike/sikemux/releases/download/v0.6.4/Sikemux_0.6.4_aarch64.dmg
    credit: nodelike
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sikemux puts your coding agents in one window, one project per sidebar entry. Start a chat with Claude Code, Codex, Antigravity, OpenCode or another supported agent, and it runs on the subscription you already have for that agent. Any agent that speaks the Agent Client Protocol can be added by hand.

- A coordinator called Chief splits a goal across several agents, each in its own Git worktree with its own ports.
- Claude Code and Codex sessions flip between a chat view and the agent's own terminal interface without losing the draft.
- A conversation can move from one agent to another with its context when you hit a rate limit.
- Live bars show session and weekly quota for each account you add.
- Each agent gets a WebKit browser beside its chat, with separate signed-in profiles.
- On a MacBook, pending approvals and questions appear in the notch, so you can answer from any app.

Terminals, agents and dev servers run in a background core, so they keep going when you quit and come back when you reopen the window. A code editor, Git diffs and project search sit in the same window. Sikemux can also link Linux servers and SSH hosts, and phone apps notify you when an agent needs approval.

The Mac app is built in Rust with GPUI and needs an Apple silicon Mac with macOS 11 or later. Version 0.6.4 is notarized. It needs no account to run on your own computer.
