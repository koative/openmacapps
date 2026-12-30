---
name: "Ambo"
summary: "Puts Claude Code, Codex and Antigravity chats in one Mac window, with an iPhone and iPad app beside it."
category: "Developer tools"
tags:
  - "coding-agents"
  - "claude-code"
  - "codex"
  - "antigravity"
  - "ios-companion"
repository: "https://github.com/geragarazagh/ambo"
website: "https://geragaraza.com/apps/ambo/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/ambo/blob/main/LICENSE"
download: "https://github.com/geragarazagh/ambo/releases/latest"
freeDownload: true
macos: "27"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/ambo"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/ambo"
  - "https://github.com/geragarazagh/ambo/releases/tag/v0.4"
  - "https://geragaraza.com/apps/ambo/"
  - "https://github.com/geragarazagh/ambo/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/ambo/blob/main/skills/ambo/SKILL.md"
  - "https://github.com/geragarazagh/ambo/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/ambo/releases/latest/download/Ambo.dmg", "credit": "Ambo contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Ambo is a chat window for coding agents that otherwise live in Terminal. It starts the official command-line tools of Claude Code, Codex and Antigravity with the accounts you are signed in to there, and does not read their tokens. Each chat has its own model, effort level and folder.

You can write while an agent is still working. A message then steers the running turn or waits in a queue, and Send Now lets it go first.

- One search covers every past chat and the sessions you ran in Terminal with the same tools.
- A chat opens where you left it, and the steps an agent took stay folded above its answer.
- Usage shows the limits of each subscription.
- With STT installed, a microphone button takes dictation.

The iPhone and iPad app shows the same chats over the local network, encrypted, with no server in between. It needs Ambo running on a Mac.

Permission checks are off by design: agents read and change files and run commands anywhere on the Mac without asking first. The app says so on its first launch. Choose something else if you want to approve each step.

You need at least one of the three tools with its own account. Ambo has no ties to their makers. `ambo-cli` lists, reads, starts and answers chats from Terminal.

Version 0.4 needs an Apple silicon Mac with macOS 27, and the build is signed and notarized.
