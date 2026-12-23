---
name: "Tivano"
summary: "Runs Claude Code, Codex and other coding agents in one window, with sub-agents, worktrees and Git diffs."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - worktrees
  - git
  - usage-tracking
  - mcp
repository: "https://github.com/elijah7x/tivano"
website: "https://tivano.app/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/elijah7x/tivano/blob/main/LICENSE"
download: "https://github.com/elijah7x/tivano/releases/latest"
freeDownload: true
macos: "15"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/elijah7x/tivano"
  - "https://github.com/elijah7x/tivano/blob/main/LICENSE"
  - "https://github.com/elijah7x/tivano/releases/tag/v3.5.1"
  - "https://tivano.app/"
  - "https://github.com/elijah7x/tivano/blob/main/THIRD_PARTY_NOTICES.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/elijah7x/tivano/blob/main/docs/icon.png
    credit: Tivano contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tivano puts the coding agents you already use behind one chat window. Pick a project folder and a provider, describe the task, and read the replies, diffs and terminal output in the same place. It drives 14 command-line agents, among them Claude Code, Codex, Copilot and OpenCode. A built-in agent takes your own API key or a local Ollama model.

One chat can lead a team. The lead splits the job, hands parts to sub-agents and collects the results, and you decide whether each team needs your approval first. A second model can review the combined diff.

Two chats in one repository do not overwrite each other, because the second moves to its own Git worktree. Hidden checkpoints after each turn let you revert. Commits, pushes and pull requests happen from the same window.

A small weather scene above the chat list replaces most notifications. Wind means a chat is waiting for you, sun means one has finished, and rain means something failed.

Tivano itself is free, while each provider bills you under its own plan. Conversations stay on the Mac, and prompts go to the provider you pick. Voice sessions send audio to OpenAI through your Codex sign-in. The token usage page needs the separate Token Taken app.

It needs macOS 15 or later on Apple silicon and is notarized. Tivano began as a fork of Droppy Code and is not connected to it. The AGPL license carries added terms on keeping the original credit.
