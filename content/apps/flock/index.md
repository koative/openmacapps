---
name: "flock"
summary: "A tiling workspace that runs several Claude Code sessions side by side with shell and Markdown panes."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - workspaces
  - markdown
repository: "https://github.com/baahaus/flock"
website: "https://baahaus.github.io/flock/"
license: "MIT"
licenseUrl: "https://github.com/baahaus/flock/blob/main/LICENSE"
download: "https://github.com/baahaus/flock/releases/latest"
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/baahaus/flock"
  - "https://github.com/baahaus/flock/blob/main/LICENSE"
  - "https://github.com/baahaus/flock/releases/latest"
  - "https://baahaus.github.io/flock/"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/baahaus/flock/main/AppIcon.icns"
    credit: "Brandon Anderson (baahaus)"
    license: "MIT repository asset; app name and icon retained by Brandon Anderson (baahaus)"
---

Tile several Claude Code sessions, shell terminals, and editable Markdown files inside one window without juggling separate terminal tabs. Panes rearrange automatically as you split horizontally, split vertically, or maximize a single view, and your layout, panes, and working directories come back when you reopen the app.

Each pane is a Claude Code session with thinking, working, waiting, or idle indicators, a shell terminal with autosuggestions, or an autosaving Markdown editor. A global hotkey (Control-backtick) shows or hides the window, and external Markdown edits open a conflict dialog.

- Press `Command-K` for the fuzzy command palette, `Command-Shift-B` to broadcast one message to every pane, or `Command-Shift-L` to inspect a Claude pane's file and command change log.
- Search inside one terminal with `Command-F` or across every open terminal and Markdown pane with `Command-Shift-F`.
- Turn on optional `wren` prompt compression in preferences to shorten pasted terminal prompts on Apple Silicon using MLX.
- Enable the status bar to monitor daily token usage, estimated costs, and Anthropic plan limits across all Claude sessions.

flock requires macOS 13 or later, and the prompt-compression feature uses an Apple Silicon MLX model. Usage tracking reads plan limits from the Anthropic API, and the auto-updater checks for new versions on launch unless you turn it off. Building from source requires Xcode with Swift 5.9 or newer.
