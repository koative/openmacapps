---
name: "Trek"
summary: "Runs Claude Code, Codex, OpenCode, Cursor and other agents, or API and local models, as threads in one inbox with approvals."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - worktrees
  - local-ai
  - terminal
  - cross-platform
repository: "https://github.com/dokyit/Trek"
website: "https://trekdesktop.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/dokyit/Trek/blob/main/LICENSE"
download: "https://github.com/dokyit/Trek/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "dokyit/trek/trek"
featured: false
added: "2026-12-04"
verified: "2026-12-21"
sources:
  - "https://github.com/dokyit/Trek"
  - "https://github.com/dokyit/Trek/blob/main/LICENSE"
  - "https://github.com/dokyit/Trek/releases/tag/v0.4.82"
  - "https://github.com/koative/openmacapps/issues/142"
  - "https://trekdesktop.com"
  - "https://github.com/dokyit/homebrew-trek/blob/main/Casks/trek.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dokyit/Trek/blob/main/crates/trek-assets/assets/brand/icon.png
    credit: Trek contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Trek collects coding agents into one window. Each task is a thread, and threads from different agents sit in a single inbox sorted by whether they are working, waiting or need you. When an agent stops to ask a question or request approval, its thread moves to the top, and it resumes once you answer.

Trek drives each vendor's own command-line tool, so Claude Code, Codex, OpenCode, Cursor, GitHub Copilot, Goose, Amp and any agent that speaks ACP use the subscriptions you already have. With an API key from Anthropic, OpenAI, Gemini, OpenRouter and others, or with a local model through Ollama, LM Studio or llama.cpp, Trek supplies its own read, edit, write and run tools behind the same approval gates.

Next to a thread you get a terminal, a browser with element picking, a built-in editor for keeping or undoing the agent's changes, and on a Mac a live iOS Simulator mirror. A thread can get its own git worktree, and pull request cards show checks and conflicts. An iPhone companion pairs over your network or Tailscale for approvals away from the desk.

The interface is written in Rust with the GPUI framework. Trek needs macOS 13 or later, with separate builds for Apple silicon and Intel. Version 0.4.82 is signed with a Developer ID and notarized.
