---
name: 'Loadout'
summary: "Lists, toggles and edits the skills, slash commands, subagents, plugins and MCP servers loaded by your coding assistants."
category: 'Developer tools'
tags:
  - coding-agents
  - plugins
  - usage-tracking
repository: https://github.com/migsilva89/loadout
website: https://loadout.migsilva.dev
license: MIT
licenseUrl: https://github.com/migsilva89/loadout/blob/main/LICENSE
download: https://github.com/migsilva89/loadout/releases
arch: both
macos: "15"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/migsilva89/loadout
  - https://github.com/migsilva89/loadout/blob/main/LICENSE
  - https://github.com/migsilva89/loadout/releases
  - https://loadout.migsilva.dev
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/migsilva89/loadout/main/Resources/Loadout.iconset/icon_512x512%402x.png
    credit: 'Miguel Silva (Loadout)'
    license: 'MIT repository asset; Loadout name and icon retained by the project'
---

Loadout gathers skills, plugin items, slash commands, subagents and MCP servers from Claude Code, Codex and Antigravity into one window. A project view shows what an assistant sees in a folder, and you can copy project items into your personal setup.

- Reads each assistant's session logs without modifying them to show how often an item ran, marking unverifiable history formats as unsupported instead of reporting zero.
- Switches individual skills, commands, subagents or MCP servers off without deleting them, re-applying choices after plugin updates.
- Shares a skill across assistants by moving it to `~/.agents/skills` and symlinking it, refusing to merge conflicting copies on its own.
- Edits items with live validation or hands disposable copies to an installed `claude`, `codex`, `opencode` or `agy` CLI so you can accept or reject proposed changes.
- Takes a backup before every write and sends deleted files to the Trash instead of running `rm`.

The app requires macOS 15 or later on Apple silicon or Intel and is signed and notarized, with built-in updates from a signed feed. Codex's local plugin controls require a Codex version that supports its plugin inventory protocol, while workspace-managed switches stay in Codex.

Loadout keeps its backups and usage index in `~/Library/Application Support/Loadout/` and makes no network calls itself. When you use chat, the assistant CLI connects to its provider using credentials Loadout never sees.
