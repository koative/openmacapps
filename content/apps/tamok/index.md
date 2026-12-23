---
name: "Tamok"
summary: "Runs terminals, Git worktrees and coding agents on your Mac and shows an iPhone which agent needs you."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - worktrees
  - claude-code
  - git
  - remote-control
  - usage-tracking
repository: "https://github.com/hardmax-as/tamok"
website: "https://tamok.dev"
license: "Apache-2.0"
licenseUrl: "https://github.com/hardmax-as/tamok/blob/main/LICENSE"
download: "https://github.com/hardmax-as/tamok/releases/latest"
freeDownload: true
macos: "26"
arch: both
notarized: true
homebrew: "hardmax-as/tap/tamok"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/hardmax-as/tamok"
  - "https://github.com/hardmax-as/tamok/blob/main/LICENSE"
  - "https://github.com/hardmax-as/tamok/releases/tag/v0.3.7"
  - "https://github.com/hardmax-as/tamok/blob/main/apps/macos/README.md"
  - "https://tamok.dev"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/hardmax-as/tamok/releases/download/v0.3.7/Tamok-Workspace-0.3.7.dmg"
    credit: "Hardmax AS"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Tamok Workspace is a terminal window arranged around Git worktrees. The sidebar lists them with the state of their pull requests and checks, and each opens its own tabs, where you run Claude Code, Codex, OpenCode or a plain shell. Tamok notices whether an agent is working, waiting or finished and tells you when one needs an answer.

Shells are kept by a separate background program, so they survive when you quit or update the app. It also finds agents that already run in tmux, Zellij, WezTerm, kitty and other terminals.

- Read a diff, comment on lines and send the comments to the agent.
- Commit, push, open or merge a pull request, with a confirmation before a merge.
- Send one reviewed message to several agents.
- See the remaining Claude, Codex and Gemini limits.

A free iPhone app shows the same sessions, with the conversation, the terminal and the diff. Phone and Mac talk over your own Tailscale network, so you need an account there and both devices on it. Notifications can pass through a relay, which gets either a generic alert or an encrypted preview.

Tamok does not type into a session by itself. Approving a tool call or sending text takes a click or a tap, except for the scheduled agents and the hands-free voice mode that you can set up. Scripts that come with a repository run only after you trust them.

Version 0.3.7 is notarized and needs macOS 26 or later. It is a universal build, but the developer has not tried it on Intel hardware. The iPhone app needs iOS 26. You install the agents yourself and use your own accounts with them.
