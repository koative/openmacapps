---
name: "Coincide"
summary: "Native macOS client that runs Claude Code, Codex and other coding agents in one window, using the logins you already have."
category: "Developer tools"
tags:
  - coding-agents
  - language-models
  - git
repository: "https://github.com/apoorvdarshan/coincide"
website: "https://coincide.dev"
license: "MIT"
licenseUrl: "https://github.com/apoorvdarshan/coincide/blob/main/LICENSE"
download: "https://github.com/apoorvdarshan/coincide-archived/releases/latest"
maintenance: "unmaintained"
maintenanceNote: "Discontinued by its developer; the repository is archived."
macos: "26"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/apoorvdarshan/coincide"
  - "https://github.com/apoorvdarshan/coincide/blob/main/LICENSE"
  - "https://github.com/apoorvdarshan/coincide/releases"
  - "https://coincide.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/apoorvdarshan/coincide/main/Coincide/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Apoorv Darshan"
    license: "MIT; upstream app icon (resized), trademarks retained"
---

Coincide puts several coding agents in one window: Claude Code, Codex, Cursor, Grok Build, OpenCode and Antigravity share one model picker, and a thread can continue in a different agent partway through. It drives each agent's own command-line tool, so you need that tool installed and signed in, and Coincide does not proxy or meter tokens. It also has git diffs, pull request views, checkpoints and an integrated terminal. It is for developers who already use these agents and want them in one place.

It requires macOS 26 or later, on Apple silicon and Intel Macs. The README says every release is signed with Developer ID and notarized by Apple. The project describes itself as in early development with rough edges. The README warns that Google's terms bar third-party access to Antigravity and that some accounts have been suspended, so read that notice before signing in to Antigravity. Computer Use is off by default.
