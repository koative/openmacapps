---
name: "Friday Code"
summary: "Puts Claude Code, Codex, Cursor and other coding agents in one app, where they split a job on a board and review each other."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - claude-code
  - code-review
  - git
  - cross-platform
repository: "https://github.com/splashxmoon/friday-code"
website: "https://www.tryfridaywork.com"
license: "MIT"
licenseUrl: "https://github.com/splashxmoon/friday-code/blob/main/LICENSE"
download: "https://github.com/splashxmoon/friday-code/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/splashxmoon/friday-code"
  - "https://github.com/splashxmoon/friday-code/blob/main/LICENSE"
  - "https://github.com/splashxmoon/friday-code/releases/tag/v0.4.10"
assets:
  - path: ./assets/icon.png
    source: https://github.com/splashxmoon/friday-code/blob/main/build/icon.png
    credit: Friday Code contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Friday Code runs the AI coding tools you already use, such as Claude Code, Codex and Cursor, together in one window. It finds the tools signed in on your computer when it opens and drives them on their own subscriptions, so there are no API keys to add and no new plan.

Give it a job and the agents behave like a small team. One turns the job into a shared task board, and the others pick up the parts that suit them. Each works in its own git worktree and branch, so nobody overwrites anybody. They message each other as they go, and you see every message.

- A finished task is checked by another agent, on a different model when one is free, before you read the diff.
- You can leave notes on any line of the diff, then commit.
- When one tool runs out of usage, another picks up its task with a record of what was done.
- A per-project lead agent plans a goal, sets checks for what done means and can work overnight. You choose whether it asks first, stops at a branch or opens a pull request; it never merges.
- The built-in editor puts every agent's chat beside your files, terminal and extensions.

Friday has no account and no model of its own, and it listens only on 127.0.0.1. The developer says it sends only a few anonymous usage counts to PostHog, never code or prompts, and you can turn them off.

Friday needs macOS 13 or later. There are separate notarized downloads for Apple silicon and Intel, and it also runs on Windows and Linux or from Node.js with `npx`.
