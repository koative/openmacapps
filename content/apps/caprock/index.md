---
name: "Caprock"
summary: "Runs Claude Code, Codex, OpenCode and Gemini CLI side by side and tracks which sessions wait on you, what they cost and their CI."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - terminal
  - usage-tracking
  - worktrees
  - cross-platform
repository: "https://github.com/dspv/caprock"
website: "https://caprock.dev"
license: "Apache-2.0"
licenseUrl: "https://github.com/dspv/caprock/blob/master/LICENSE"
download: "https://github.com/dspv/caprock/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "dspv/tap/caprock-app"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dspv/caprock"
  - "https://github.com/dspv/caprock/blob/master/LICENSE"
  - "https://github.com/dspv/caprock/releases/tag/v0.216.0"
  - "https://github.com/dspv/caprock/blob/master/docs/app.md"
  - "https://caprock.dev"
  - "https://github.com/dspv/homebrew-tap/blob/main/Casks/caprock-app.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dspv/caprock/blob/master/app/src-tauri/icons/icon.icns
    credit: Caprock contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Caprock gathers the coding-agent sessions on your machine into one window. Claude Code, Codex, OpenCode and Gemini CLI run in real terminal tabs and split panes, grouped by project and git worktree, with a shell beside them. Sessions you start in your own terminal show up as well.

Sessions stuck on a permission prompt rise to the top. For sessions Caprock started, you answer Yes or No from the card, a notification, the menu bar or a paired phone, and a notification offers Approve only when it shows the whole request.

- Every turn is priced at API list prices, per repository, as an estimate rather than a bill, with your Claude and Codex plan windows beside it and a warning before the limit.
- A pipeline view lists the repository's pull requests with each CI check, and a failing run or conflict can be handed back to an agent.
- Session history stays searchable after Claude Code's own 30-day cleanup removes the transcript.
- Loop alerts catch an agent repeating the same tool calls.
- `caprock mcp` lets agents read past sessions, costs and CI, read-only.

Everything is stored in one SQLite file and served on loopback only, with no account and no telemetry. A phone pairs by QR code through an encrypted relay that carries only ciphertext. Under the app runs a daemon that also serves a browser dashboard, and it can be installed on its own.

The Mac app is a Universal build for Apple silicon and Intel on macOS 13 or later, signed with a Developer ID and notarized. Windows and Linux builds are released alongside it.
