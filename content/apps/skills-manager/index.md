---
name: "Skills Manager"
summary: "A desktop app that keeps one library of AI agent skills and installs them into Claude Code, Codex, Cursor and other tools."
category: "AI"
tags:
  - coding-agents
  - agents
  - sync
  - cross-platform
repository: https://github.com/xingkongliang/skills-manager
website: https://skillsmanager.dev
license: "MIT"
licenseUrl: https://github.com/xingkongliang/skills-manager/blob/main/LICENSE
download: https://github.com/xingkongliang/skills-manager/releases
arch: both
notarized: true
homebrew: "skills-manager"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/xingkongliang/skills-manager
  - https://github.com/xingkongliang/skills-manager/blob/main/LICENSE
  - https://github.com/xingkongliang/skills-manager/releases
  - https://skillsmanager.dev
  - https://github.com/xingkongliang/skills-manager/blob/main/README.md
assets:
  - path: ./assets/icon.png
    source: https://github.com/xingkongliang/skills-manager/blob/main/src-tauri/icons/icon.png
    credit: "Tianliang Zhang"
    license: "MIT; upstream project asset, trademarks retained"
---

Skills Manager keeps the skills for your AI coding agents in one library and puts each one into the agents you choose, by symlink or copy. Add skills from a Git repository, a local folder, a zip archive or the skills.sh marketplace.

- Presets add a named group of skills to an agent in one click.
- Each agent has a page listing everything in its folder, including skills installed by other means.
- Project workspaces compare a repository's local skills with your library and sync either way.
- Git-based skills can be checked for upstream updates, and you are asked before your own edits are overwritten.

It knows dozens of agents out of the box, among them Claude Code, Codex and GitHub Copilot, and you can add others by pointing it at their folders. Agents can also drive the app themselves through a bundled command-line tool, after a one-time setup from the library page.

Backup is optional. Sign in with GitHub and the app creates a private repository, pushes changes in the background and keeps several computers in step. API keys and tokens are not included, and skills over 100 MB stay local. Any other Git remote works too.

Downloads cover Apple silicon and Intel Macs, and releases since 1.29.0 are signed and notarized. Update checks only notify you. Installing and restarting each need a click. The project does not manage MCP servers or skills on remote machines.
