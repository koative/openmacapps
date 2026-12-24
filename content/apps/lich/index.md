---
name: "lich"
summary: "A desktop workspace for terminal coding agents, with real terminals, git worktrees, diffs and pull requests side by side."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - git
  - cross-platform
repository: https://github.com/lichdotdev/lich
website: https://lichdotdev.github.io/lich/
license: "AGPL-3.0-only"
licenseUrl: https://github.com/lichdotdev/lich/blob/main/LICENSE
download: https://github.com/lichdotdev/lich/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lichdotdev/lich
  - https://github.com/lichdotdev/lich/blob/main/LICENSE
  - https://github.com/lichdotdev/lich/releases
  - https://lichdotdev.github.io/lich/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lichdotdev/lich/main/build/appicon-mac.png
    credit: "omartelo"
    license: "AGPL-3.0-only (repository license); upstream project asset"
---

Press Cmd+P to jump between parallel coding-agent sessions, or open a git repository to run Claude Code, Codex, opencode, and five other agents in one window. Sessions run in a terminal and, for every supported agent except Crush, as a chat with a GUI/TUI switch moving the conversation between them.

- Each task can get its own git worktree, with lich copying your `.env` files and assigning a free dev-server port. Diffs sit beside the chat for inline comments.
- A built-in editor uses language servers on your `PATH` for errors, completions, and go to definition, plus Vim mode with Neovim.
- Built-in Pulls reviews inline and merges GitHub pull requests and GitLab merge requests without opening a browser.
- A browser beside the session lets you point, draw, and leave notes the agent reads back as one prompt.
- Sandboxed agents can skip permission prompts inside a sandbox isolated from your keys, credentials, and other repositories.

The app has no account and no API key of its own, though first launch installs agents through each vendor's installer and signs you in. Support varies by agent; Crush runs only in a terminal, with no chat mode.

Both Apple silicon and Intel builds ship on GitHub Releases. The macOS builds are unsigned, so Gatekeeper warns on a direct download; `brew install --cask lichdotdev/tap/lich` skips that prompt.
