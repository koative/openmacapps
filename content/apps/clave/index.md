---
name: 'Clave'
summary: "Runs multiple coding-agent CLI sessions side by side in split or grid layouts, with a git panel and SSH remotes."
category: 'Developer tools'
tags:
  - coding-agents
  - terminal
  - workspaces
  - git
  - ssh
repository: https://github.com/antasphere/clave
website: https://github.com/antasphere/clave
license: MIT
licenseUrl: https://github.com/antasphere/clave/blob/prod/LICENSE
download: https://github.com/antasphere/clave/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/antasphere/clave
  - https://github.com/antasphere/clave/blob/prod/LICENSE
  - https://github.com/antasphere/clave/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/antasphere/clave/prod/build/icon.png
    credit: 'Antasphere'
    license: 'MIT repository asset; Clave name and icon retained by Antasphere'
---

Open Claude Code, Antigravity CLI, Codex CLI, and Pi sessions side by side with plain terminals, arranged in split or grid layouts. Each runs in its own PTY, and named launch profiles can wrap a CLI while keeping session and resume flags intact.

A built-in git panel handles diffs, commit history, and one-click MagicSync for pulling, staging, AI commit messages, committing, and pushing. You can browse and edit local or SFTP files, link Markdown, HTML, or email drafts to a session, and attach to remote SSH hosts or a self-hosted Clave server.

The Mac build is universal for Apple silicon and Intel, and you need at least one supported agent CLI installed and authenticated. A separate Windows 10+ installer is unsigned and lacks agent state dots, tmux persistence, and Pi support. Pressing Cmd+D triggers Dangerous Mode, launching Claude Code with `--dangerously-skip-permissions`. It is never the default.

Clave has no account or cloud backend, though it sends one anonymous daily ping with a random UUID, app version, and platform to `ping.clave.work`. You can disable that ping in Settings. Update checks hit GitHub Releases, though docs conflict on whether auto-download is off by default. OpenClaw chat opens a WebSocket only on matching SSH hosts.
