---
name: "AI Memory Reader"
summary: "Opens memory files and session transcripts that AI coding agents such as Claude Code leave on disk."
category: "AI"
tags:
  - coding-agents
  - markdown
  - files
repository: "https://github.com/nvwalj/ai-memory-reader"
website: "https://github.com/nvwalj/ai-memory-reader"
license: "GPL-3.0"
licenseUrl: "https://github.com/nvwalj/ai-memory-reader/blob/main/LICENSE"
download: "https://github.com/nvwalj/ai-memory-reader/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nvwalj/ai-memory-reader"
  - "https://github.com/nvwalj/ai-memory-reader/blob/main/LICENSE"
  - "https://github.com/nvwalj/ai-memory-reader/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/nvwalj/ai-memory-reader/main/AIMemoryReader/Sources/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon.png"
    credit: "AI Memory Reader contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When coding agents scatter instructions and logs across hidden folders, you open them in AI Memory Reader to read, search, and edit them. It detects directories for Claude Code, Codex, Gemini, Cursor, Continue, GitHub Copilot, Aider, OpenClaw, Qwen Code, and Kimi CLI. By default it hides unrelated files like `package.json` until you toggle Show All JSON/JSONL Files.

- Click local links, heading anchors, and `[[wiki links]]` to navigate in place, using ⌘[ and ⌘] for history.
- Read large JSON and JSONL session transcripts in chunks, with a table of contents and a Today panel.
- Switch to editing with ⌘E for syntax highlighting and line numbers. Changes auto-save after two seconds, or press ⌘S.
- Stay put while agents write. Your open file displays a "Changed on disk" marker until you press ⌘R to reload.
- Target a file or heading from scripts using the `aimemoryreader://` URL scheme or the optional `aimr` CLI.

The Mac app requires macOS 15.0 or later and comes as a signed, notarized universal binary for Apple silicon and Intel. If you build from source, you need XcodeGen, Xcode 16.0 or later, and Swift 6.0.

The developer says the app makes zero network calls beyond one daily GitHub release check, which you can skip. Mac App Store builds skip that check. Your recent files and folders sync through iCloud.
