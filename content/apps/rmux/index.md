---
name: "rmux"
summary: "Groups terminals into project workspaces with splits and shows which coding agent needs an answer."
category: "Developer tools"
tags:
  - "terminal"
  - "terminal-emulator"
  - "coding-agents"
  - "workspaces"
  - "cross-platform"
alternativeTo:
  - "terminal"
repository: "https://github.com/rmuxapp/rmux"
website: "https://rmux.app"
license: "MIT"
licenseUrl: "https://github.com/rmuxapp/rmux/blob/main/LICENSE"
download: "https://github.com/rmuxapp/rmux/releases/latest"
freeDownload: true
macos: "12"
arch: "apple-silicon"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/rmuxapp/rmux"
  - "https://github.com/rmuxapp/rmux/releases/tag/v0.1.36"
  - "https://rmux.app"
  - "https://github.com/rmuxapp/rmux/blob/main/README.md"
  - "https://github.com/rmuxapp/rmux/blob/main/docs/user-guide.md"
  - "https://github.com/rmuxapp/rmux/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/rmuxapp/rmux/blob/main/docs/brand/rmux.icns", "credit": "rmux contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Each project gets a named workspace in rmux, listed in a sidebar with its folder and Git branch. Inside a workspace you split the window into panes, zoom into one or move it to another window, all from the keyboard. Ghostty's engine draws the terminals.

Coding agents are the reason for the extra structure. Turn on the Agents dashboard and it lists which Codex or Claude Code sessions are working, waiting or done. Press Enter on a waiting one to land in its pane and answer there; rmux does not approve anything for you. The dashboard depends on status messages from the agents, so each needs a short setup first.

- Mission Control, on Shift-Command-M, shows the panes of every window at once.
- Notifications and unread marks point to terminals that finished or need you.
- A command palette searches actions and workspaces.
- An optional local socket lets scripts open workspaces, send input and read output through `rmuxctl`.

Apple's Terminal has tabs and basic splits but no notion of a project or an agent. rmux is the heavier choice, and it makes sense once several sessions run side by side.

The project calls its releases previews, and they come often, so expect changes. The Mac version is the most complete one. It needs an Apple silicon Mac with macOS 12 or later, and the app is signed and notarized. Linux and Windows builds are at an earlier stage.
