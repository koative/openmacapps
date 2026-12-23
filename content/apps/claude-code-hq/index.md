---
name: "Claude Code HQ"
summary: "Lists your Claude Code sessions in a sidebar and lets you answer their questions and approvals there."
category: "Developer tools"
tags:
  - claude-code
  - coding-agents
  - monitoring
  - notifications
  - usage-tracking
  - menu-bar
repository: "https://github.com/v4lheru/claude-code-hq-macos"
website: "https://v4lheru.github.io/claude-code-hq-macos/"
license: "MIT"
licenseUrl: "https://github.com/v4lheru/claude-code-hq-macos/blob/main/LICENSE"
download: "https://github.com/v4lheru/claude-code-hq-macos/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/v4lheru/claude-code-hq-macos"
  - "https://github.com/v4lheru/claude-code-hq-macos/blob/main/LICENSE"
  - "https://github.com/v4lheru/claude-code-hq-macos/releases/tag/v0.4.11"
  - "https://github.com/v4lheru/claude-code-hq-macos/blob/main/SECURITY.md"
  - "https://v4lheru.github.io/claude-code-hq-macos/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/v4lheru/claude-code-hq-macos/releases/download/v0.4.11/Claude-Code-HQ-0.4.11-Mac.zip"
    credit: "v4lheru"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

When Claude Code runs in VS Code, a terminal and the desktop app at the same time, it is easy to miss the one that stopped to ask something. Claude Code HQ puts every session on this Mac in a sidebar as a card. A card that waits for you gets a pulsing red outline and moves to the top, with the full request and the buttons to answer it.

Cards also show which subagents are active, the tools they used last and an estimate of tokens and cost. The sidebar locks to the edge of the screen in two widths, and Fit Apps resizes your other windows to sit beside it. A larger view spreads all sessions over the whole window.

Only watching works at first, by reading Claude's local session records. The rest is opt-in and changes files:

- Connecting approvals adds a hook to `~/.claude/settings.json`.
- Connecting usage limits adds or wraps the status line entry there.
- Fit Apps needs the Accessibility permission.

One change happens without asking. The first time you open the app from Applications, it sets up a launch agent that starts it at login and reopens it when it quits. You can turn that off in its menu, and should do so before you delete the app.

HQ has no account or analytics. It does show parts of your transcripts, so think about it before you share your screen. It is independent and not made by Anthropic.

Version 0.4.11 is a universal zip for macOS 14 or later that also needs Apple's Command Line Tools, for Python. It is ad-hoc signed and not notarized. If macOS refuses to open it, the README suggests building it from source.
