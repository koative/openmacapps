---
name: "Orchestrator"
summary: "Experimental Mac app for browsing repositories, running Codex conversations, managing Kanban tasks and reviewing local code."
category: "Developer tools"
tags:
  - coding-agents
  - git
  - kanban
  - code-review
repository: "https://github.com/zachealy1/orchestrator"
website: "https://zachealy1.github.io/orchestrator/"
license: "MIT"
licenseUrl: "https://github.com/zachealy1/orchestrator/blob/main/LICENSE"
download: "https://github.com/zachealy1/orchestrator/releases/tag/v0.2.0-beta.3"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/zachealy1/orchestrator"
  - "https://github.com/zachealy1/orchestrator/blob/main/LICENSE"
  - "https://github.com/zachealy1/orchestrator/releases"
  - "https://zachealy1.github.io/orchestrator/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/zachealy1/orchestrator/main/src-tauri/icons/icon.icns"
    credit: "Zac Healy"
    license: "MIT; upstream app icon, trademarks retained"
---

Open a repository alongside a Codex conversation and run coding tasks, Kanban cards, and local code reviews in one window, as an experimental community beta. Orchestrator is an independent project, not an OpenAI product.

- Inspect repository files with syntax highlighting and line numbers beside your chat or board.
- Track tasks on a Kanban board, pick a target branch for new card branches, and move cards through review.
- Open delegated subagent tasks to check their original instructions, transcripts, and activity beside the parent chat.
- Review diffs per repository across single- or multi-repository workspaces, or publish draft review requests to GitHub or GitLab.
- Check local run activity, token totals, and outcomes by workspace and date range, with Codex account usage limits shown separately.

The app requires macOS 15 or later on Apple silicon or Intel. Builds are ad-hoc signed. Because they are not notarized by Apple, macOS may block the first launch. Never disable Gatekeeper globally. Browser, Computer Use, and plugin integrations are experimental and may need separately installed tools. Self-managed GitLab requires HTTPS with normal certificate verification, and custom SSH aliases, subpath installs, forks, pipelines, and in-app merging are unsupported.

AI tasks require your own Codex account. GitLab credentials use macOS Keychain. Production releases send minimal daily installation activity to PostHog by default; turn it off under Settings, Privacy, Share installation activity. Connected AI providers and integrations still receive data you share with them.
