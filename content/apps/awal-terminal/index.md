---
name: Awal Terminal
summary: A Mac terminal emulator built around AI coding agents, with per-model profiles, cost tracking and foldable output.
category: Developer tools
tags:
  - terminal
  - coding-agents
  - git
  - dictation
  - terminal-emulator
repository: https://github.com/AwalTerminal/Awal-terminal
website: https://awalterminal.github.io/Awal-terminal/
license: MIT
licenseUrl: https://github.com/AwalTerminal/Awal-terminal/blob/main/LICENSE
download: https://github.com/AwalTerminal/Awal-terminal/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/AwalTerminal/Awal-terminal
  - https://github.com/AwalTerminal/Awal-terminal/blob/main/LICENSE
  - https://github.com/AwalTerminal/Awal-terminal/releases
  - https://awalterminal.github.io/Awal-terminal/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/AwalTerminal/Awal-terminal/main/app/Sources/AwalTerminalLib/App/Resources/AppIcon.icns
    credit: Awal Terminal contributors
    license: MIT repository asset; project name and icon retained by the project
---

Press `Cmd+Shift+S` to grab a screen region and drop its file path straight into a running Claude Code, Gemini CLI, or Codex CLI session. Built with Swift and Rust on top of Metal rendering, Awal Terminal runs at 120fps with a 10,000-line scrollback buffer and keeps all settings in `~/.config/awal/config.toml`.

- Per-model profiles let you switch between Claude, Gemini, Codex, or a plain shell, while a separate AI side panel tracks token usage, costs, context window, and git changes.
- Tool calls, diffs, and code blocks fold automatically with syntax highlighting, and you can copy output as Markdown or record sessions to GIF.
- A Mission Control window (`Cmd+Shift+D`) lists active agents across tabs and windows with elapsed time, total cost, and kill switches.
- On-device speech recognition handles push-to-talk voice input, while a dropdown quick terminal opens from anywhere with ``Ctrl+` ``.
- AI components detect your project stack and inject rules, skills, agents, and MCP servers from git, localskills, or local directories, with a hook approval gate and security scan.

A Danger Mode toggle skips all AI tool confirmation prompts, though it resets whenever the app relaunches. Direct GitHub downloads are not notarized by Apple, so macOS blocks the first launch unless you right-click to open or clear quarantine with `xattr -cr AwalTerminal.app`; Homebrew skips that step. The app checks GitHub Releases for updates and pulls AI components from any registry you configure.
