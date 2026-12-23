---
name: "Pi-n"
summary: "Wraps the Pi coding agent in a desktop workbench with diffs, a terminal and task graphs that run several agents at once."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - terminal
  - model-providers
  - mcp
  - cross-platform
alternativeTo:
  - claude-code
repository: "https://github.com/zhexusun10/pi-n"
website: "https://github.com/zhexusun10/pi-n"
license: "MIT"
licenseUrl: "https://github.com/zhexusun10/pi-n/blob/main/LICENSE"
download: "https://github.com/zhexusun10/pi-n/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/zhexusun10/pi-n"
  - "https://github.com/zhexusun10/pi-n/blob/main/LICENSE"
  - "https://github.com/zhexusun10/pi-n/releases/tag/v2.8.8"
  - "https://github.com/zhexusun10/pi-n/blob/main/docs/user-guide.md"
  - "https://github.com/earendil-works/pi"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zhexusun10/pi-n/blob/main/src-tauri/icons/icon.png
    credit: Pi-n contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Choose a project folder, describe a change, and Pi-n has the Pi coding agent read, edit and test the code while you watch. Each reply shows its tool calls, exit codes and file changes, and one click folds all of that into short summary lines.

Pi is a small open-source agent that normally runs in a terminal. Pi-n bundles it with its own copy of Node.js and adds what Pi leaves out: web search, a time limit for stuck commands, recovery from dropped connections and a docked terminal.

Two modes are available. Direct is a single conversation. Compile turns a larger goal into a graph of tasks that separate agents work on in parallel, each in the project or in a private copy, with the results merged afterwards.

- Branch a conversation to try a second approach.
- Redirect the agent mid-task, or queue a message for later.
- See how much context is used and how much came from the cache.

Claude Code is tied to Anthropic's models. Pi-n lets you sign in to several providers or enter an API key, and you pay that provider for what you use. Nothing works until one is connected.

Agents run shell commands with your user's rights, so start with a project under version control. An experimental Ambient Hook goes further and lets the agent react to events in the background.

Version 2.8.8 has separate disk images for Apple silicon and Intel, both notarized by Apple, for macOS 12 or later. The app appears as Pi^n in Applications.
