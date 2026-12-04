---
name: "Unterm"
summary: "Runs Claude Code, Codex and other agents in a GPU terminal that tracks their state, queues their prompts and exposes MCP."
category: "Developer tools"
tags:
  - terminal-emulator
  - terminal
  - coding-agents
  - mcp
  - worktrees
  - cross-platform
repository: "https://github.com/zhitongblog/unterm"
website: "https://unterm.app"
license: "MIT"
licenseUrl: "https://github.com/zhitongblog/unterm/blob/master/LICENSE.md"
download: "https://github.com/zhitongblog/unterm/releases/latest"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/zhitongblog/unterm"
  - "https://github.com/zhitongblog/unterm/blob/master/LICENSE.md"
  - "https://github.com/zhitongblog/unterm/releases/tag/v0.75.1"
  - "https://unterm.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zhitongblog/unterm/blob/master/assets/icon/hicolor/512x512/ai.unzoo.unterm.png
    credit: Unterm contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Unterm is a terminal built for running coding agents all day. Open Claude Code, Codex, Gemini CLI or Aider in any pane, and Unterm notices which agent runs there and whether it is working, waiting for you, idle or done. Tab badges show each state, and a count in the top bar covers every window.

Its Agent Cockpit groups the tools for keeping several agents busy:

- An inbox, on Control-Shift-A, lists every agent waiting for an answer, longest wait first, and Return jumps to its pane.
- A fleet runs one task on several agents, each in its own git worktree and tab.
- Review snapshots a repository before an agent touches it, then shows each agent's diff in a web page to merge, discard or roll back.
- A local MCP server and the `unterm-cli` tool let an agent drive the terminal, read output and take screenshots.

As a terminal it draws on the GPU through Metal and shows images over the kitty, iTerm2 and sixel protocols. It records sessions to Markdown with tokens masked and takes long screenshots of the whole scrollback. Right-click always pastes. Settings open in a local web page rather than inside the terminal.

Unterm started as a fork of WezTerm and keeps some of its components under the MIT license. Versions for Windows and Linux come from the same code. Version 0.75.1 for the Mac is a Universal build for Apple silicon and Intel, signed and notarized, and its DMG adds an Open in Unterm item to Finder.
