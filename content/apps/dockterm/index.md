---
name: "DockTerm"
summary: "Runs Claude Code sessions side by side in a terminal grid, with diffs, Git and a notch face that shows when Claude waits."
category: "Developer tools"
tags:
  - terminal
  - claude-code
  - coding-agents
  - notch
  - git
  - usage-tracking
  - cross-platform
repository: "https://github.com/munvard/dockterm"
website: "https://munetic.net/dockterm"
license: "MIT"
licenseUrl: "https://github.com/munvard/dockterm/blob/main/LICENSE"
download: "https://github.com/munvard/dockterm/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: "munvard/dockterm/dockterm"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/munvard/dockterm"
  - "https://github.com/munvard/dockterm/blob/main/LICENSE"
  - "https://github.com/munvard/dockterm/releases/tag/v0.32.3"
  - "https://github.com/munvard/homebrew-dockterm"
  - "https://munetic.net/dockterm"
assets:
  - path: ./assets/icon.png
    source: https://github.com/munvard/dockterm/blob/main/build/icon.icns
    credit: Menua Vardanyan
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DockTerm wraps your real `claude` command-line sessions in a terminal workspace instead of replacing them with a chat interface. Each pane in its grid can hold a different repository, and the side panels follow whichever pane has focus.

A small face called munu sits in the MacBook notch, or anywhere you pin it, and reads Claude's state from the terminal output. It shows whether Claude is working, finished or waiting on a yes-or-no prompt, even over a full-screen app on another desktop, and you can answer permission prompts from it.

- A checkpoint rail lists the prompts in the current session and hands a rollback to Claude's own `/rewind`.
- Subagent activity shows how many are running, what each is doing and how long it has taken.
- A diff view, staging and commits sit one keypress away, alongside file search, an editor, MCP servers, skills and agents.
- Selected terminal text can be sent into Claude as a referenced snippet.
- Usage panels show your five-hour and weekly limits, when they reset, and whether you are ahead of an even pace.

Chat mode presents the session as a clean conversation with buttons for prompts. There is also a low-glare reading theme and a Zen mode that hides the chrome.

DockTerm is an Electron app built with xterm.js and Monaco, so downloads are around 120 MB. The macOS builds come as separate disk images for Apple silicon and Intel, declare macOS 12 or later, and are signed and notarized. A cask in the developer's tap installs the same build. It also runs on Windows and Linux.
