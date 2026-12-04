---
name: "Traycer"
summary: "Runs Claude Code, Codex and other coding agents side by side on shared tasks, each in its own worktree, with specs and reviews."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - git
  - code-review
  - cross-platform
repository: "https://github.com/traycerai/traycer"
website: "https://traycer.ai"
license: "MIT"
licenseUrl: "https://github.com/traycerai/traycer/blob/main/LICENSE"
download: "https://github.com/traycerai/traycer/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/traycerai/traycer"
  - "https://github.com/traycerai/traycer/blob/main/LICENSE"
  - "https://github.com/traycerai/traycer/releases/tag/desktop-v1.5.4"
  - "https://docs.traycer.ai"
  - "https://traycer.ai/pricing"
assets:
  - path: ./assets/icon.png
    source: https://github.com/traycerai/traycer/blob/main/clients/desktop/resources/bundle/icon.icns
    credit: Traycer contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Traycer is a desktop workspace for running several AI coding agents on one project. You start a task, and it gathers the agents, files, terminals and documents for that piece of work in one place. Each agent gets its own copy of the repository on its own branch, so two of them can change code at the same time without colliding.

Agents run either in a chat pane or through their own command-line tool in a terminal pane. You bring the agents you already use, such as Claude Code or Codex, and they run on those subscriptions; Traycer also sells its own model access.

- You can switch an agent to a different model mid-task and keep the conversation.
- Agents can message one another, for example to have one review another's change.
- Specs, tickets and reviews are kept as artifacts that outlast a single chat.
- Diffs can be inspected, a turn undone, and pull requests followed from the app.

Traycer is built for teams as well as one person. Shared boards, ticket assignment and live co-editing work across devices, and the free plan includes cloud sync and agent sessions without a limit. Requests to the agents you connect go straight to their providers. The release builds may send crash reports to Sentry and analytics to PostHog.

The Mac app needs macOS 12 or later. There are separate notarized downloads for Apple silicon and Intel, and versions for Linux and Windows.
