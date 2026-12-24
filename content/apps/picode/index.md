---
name: "PiCode"
summary: "Runs local coding agent CLIs like Pi, Claude Code, Codex, and OpenCode inside one macOS desktop workspace."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - native
repository: "https://github.com/hieunc229/Pie"
website: "https://github.com/hieunc229/Pie"
license: "MIT"
licenseUrl: "https://github.com/hieunc229/Pie/blob/main/LICENSE"
download: "https://github.com/hieunc229/Pie/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hieunc229/Pie"
  - "https://github.com/hieunc229/Pie/blob/main/LICENSE"
  - "https://github.com/hieunc229/Pie/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/hieunc229/Pie/main/PiCode/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "hieunc229"
    license: "MIT; upstream app icon, trademarks retained"
---

Pick a project folder and an agent CLI you already use, then run the session beside its diffs and command output. PiCode launches executables from your login shell PATH, covering Pi, Oh My Pi, Claude Code, Codex, OpenCode, Muse Code, and DeepSeek Harness. Each harness keeps its own providers, sessions, and credentials.

- Read streaming Markdown transcripts with tool activity, reasoning states, editing, retries, steering, and queued follow-ups.
- Search, pin, rename, resume, clone, fork, export as HTML, or delete sessions in the background.
- Inspect files, diffs, and command output beside the chat, or open the terminal panel, Finder, or VS Code.
- Load commands, skills, templates, extensions, and custom providers directly from the installed harness.

PiCode requires macOS 14 Sonoma or later and one installed harness. Capabilities differ per runtime: session tree, fork, and extension dialogs are Pi-only, while DeepSeek Harness cannot resume saved sessions yet. Building from source needs Xcode with the macOS 14 SDK.

No PiCode account is needed. The app stores only interface state, and optional RPC diagnostic capture stays in memory. Credentials remain with each harness or Keychain unless you ask Settings to edit its config. Harnesses and extensions run with your macOS permissions, and project trust is not a sandbox.
