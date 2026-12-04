---
name: "Flockbook"
summary: "Shows the coding agents running in Herdr as readable conversations, with replies, approvals and a needs-you list."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - agents
  - terminal
  - markdown
repository: "https://github.com/minchenlee/flockbook"
website: "https://flockbook.mclee.dev"
license: "MIT"
licenseUrl: "https://github.com/minchenlee/flockbook/blob/main/LICENSE"
download: "https://github.com/minchenlee/flockbook/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/minchenlee/flockbook"
  - "https://github.com/minchenlee/flockbook/blob/main/LICENSE"
  - "https://github.com/minchenlee/flockbook/blob/main/docs/mac-app.md"
  - "https://github.com/minchenlee/flockbook/releases/tag/v0.16.0"
  - "https://flockbook.mclee.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/minchenlee/flockbook/releases/download/v0.16.0/Flockbook-0.16.0.dmg
    credit: Minchen Lee
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Flockbook reads the coding agents you run in Herdr, a terminal multiplexer for agents, and shows each session as a document instead of terminal output. Replies appear as Markdown with code blocks and tables, and tool calls fold into short chips. The sidebar lists your Herdr workspaces, and an overview marks every tab as working, waiting for you, done or idle.

Type under a conversation and press Return to reply, with pasted images or a file path attached. Messages you send while an agent works wait in a visible queue until it takes them.

- Question and approval cards answer an agent's options or permission requests without opening its terminal.
- A needs-you list collects every agent that is waiting, and notifications carry Allow and Deny buttons.
- Control-backtick shows the real terminal of a pane in a sheet.
- Remote access, off by default, serves a phone page over Tailscale so you can read, approve and reply from your phone.

Flockbook supports Claude Code, Codex, Grok Build, Cursor, pi and Antigravity CLI, reading their local session logs. Herdr must be running. Version 0.16.0 is a notarized universal app for macOS 15 or later, and the project is unofficial and independent of Herdr. The same reading view also ships as a layout for the Herdr app on macOS and Linux.
