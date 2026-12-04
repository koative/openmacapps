---
name: "Yardlet"
summary: "Runs Claude Code, Codex and eight other coding-agent CLIs side by side in one Mac window with your existing sign-ins."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - agents
  - terminal
repository: "https://github.com/zzunkie/yardlet"
website: "https://yardlet.app"
license: "MIT"
licenseUrl: "https://github.com/zzunkie/yardlet/blob/main/LICENSE"
download: "https://github.com/zzunkie/yardlet/releases"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "zzunkie/tap/yardlet"
featured: false
added: "2026-11-06"
verified: "2026-12-03"
icon: "./assets/icon.png"
sources:
  - "https://github.com/zzunkie/yardlet"
  - "https://github.com/zzunkie/yardlet/blob/main/LICENSE"
  - "https://github.com/zzunkie/yardlet/releases"
  - "https://yardlet.app"
  - "https://apps.apple.com/app/id6830269853"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/zzunkie/yardlet/blob/main/Packaging/AppIcon.icns"
    credit: "zzunkie"
    license: "MIT; upstream app icon, trademarks retained"
---

Yardlet gathers your coding-agent CLIs into one SwiftUI window. You pick a project, choose an agent and prompt it without global hooks, shell wrappers or edits to the agent's own settings. Every session stays in its original store, so work started in Yardlet resumes in the underlying CLI or app.

Supported CLIs include Claude Code, Codex, Antigravity CLI, OpenCode, Cursor Agent, Pi, Grok Build, Hermes, Kiro CLI and Kimi Code. You can register several accounts per provider, compare remaining session and weekly limits, and run parallel tasks in isolated Git worktrees.

- Built-in Chromium browser and Keychain-backed credential vault for sites agents need to inspect.
- Shared local and remote MCP connectors with MCP Code Mode, which chains sandboxed JavaScript tool calls while keeping per-call approvals.
- Side-by-side diffs, file restore, pull request checks via your own `gh`, scheduled tasks and cross-agent handoff.
- Remote control from another Mac, the published Yardlet Remote iOS app on the App Store, or the Android companion app via GitHub Release APKs and Google Play testing.

Yardlet runs on macOS 15 or later with notarized builds for Apple silicon and Intel, and needs at least one agent CLI already installed and signed in. An opt-in helper keeps tasks running with the Mac lid closed. The developer says the app collects no usage analytics; outside of Sparkle update checks, traffic only crosses the relay when you pair a remote device over end-to-end encryption.
