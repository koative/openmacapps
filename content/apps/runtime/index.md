---
name: "Runtime"
summary: "Desktop browser agent that runs repeatable, skill-based workflows in Chromium browsers like Chrome and Edge."
category: "AI"
tags:
  - agents
  - automation
  - browser
repository: "https://github.com/runtime-org/runtime"
website: "https://github.com/runtime-org/runtime"
license: "MIT"
licenseUrl: "https://github.com/runtime-org/runtime/blob/main/LICENSE"
download: "https://github.com/runtime-org/runtime/releases/latest"
macos: "10.13"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/runtime-org/runtime"
  - "https://github.com/runtime-org/runtime/blob/main/LICENSE"
  - "https://github.com/runtime-org/runtime/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/runtime-org/runtime/releases/download/v0.1.1/runtime_latest.dmg"
    credit: "Runtime"
    license: "MIT; upstream app icon, trademarks retained"
---

Run repeatable web tasks in Chrome or Edge inside your own logged-in browser session without switching to a separate AI browser. Instead of asking a model to inspect the live page before each click, Runtime executes predefined JSON skill recipes built from Blink tag attributes.

- Runs hand-written recipes for Amazon, Gmail, Google, and Notion, such as searching products, reading items, or triaging and replying to email.
- Gathers, ranks, and cites sources in its tabs view under research mode.
- Sends task results directly to Apple Notes.
- Includes a `gemini-gemma` model selection option and Tauri auto-updates.

Coverage is limited to the hand-written recipes the project has added so far, and the project notes this method is not infinitely scalable. Only Chromium browsers such as Chrome and Edge work today; Firefox, Brave, Dia, and Comet are listed as planned. No code has been pushed since August 2025.

Although the README mentions no API dependencies, its setup steps ask for a Gemini API key in a local environment file. Runtime runs on both Apple silicon and Intel Macs under the MIT license and declares macOS 10.13 or later. Building from source requires Node and Rust. Releases are signed with a Developer ID and notarized.
