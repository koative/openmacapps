---
name: "Rocuronium"
summary: "Runs AI agents in a separate macOS login session with their own cursor and checks that each action really changed something."
category: "Developer tools"
tags:
  - agents
  - automation
  - developer-utilities
repository: "https://github.com/kageroumado/rocuronium"
website: "https://github.com/kageroumado/rocuronium"
license: "MIT"
licenseUrl: "https://github.com/kageroumado/rocuronium/blob/main/LICENSE"
download: "https://github.com/kageroumado/rocuronium/releases/latest"
macos: "26.5"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kageroumado/rocuronium"
  - "https://github.com/kageroumado/rocuronium/blob/main/LICENSE"
  - "https://github.com/kageroumado/rocuronium/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/kageroumado/rocuronium/releases/download/v1.6.2/Rocuronium-1.6.2.dmg"
    credit: "kageroumado"
    license: "MIT; upstream app icon, trademarks retained"
---

Give an AI agent its own macOS login session, desktop, and cursor instead of sharing yours. Rocuronium shows agent activity in an overlay and isolates windows on virtual displays.

After each click, keypress, or menu action, Rocuronium checks focus, selection, window state, read-back, or pixels, reporting each result as `confirmed`, `noEffect`, or `unverifiable`.

- Observe apps via accessibility trees, element search, on-device OCR, screenshots, and pixel diffs.
- Find controls with local vision models when an app exposes little accessibility data.
- Run sequential plans with postconditions and abort, continue, pause-for-human, or fallback policies, with CLI and MCP automation tools.

Rocuronium requires Apple silicon and macOS 26.5 or later. Accessibility permission is required. Screen Recording is also required for screenshots and OCR. Starting a session or taking your cursor requires approval, while MCP can inspect or stop sessions. Press Control-Option-Shift-Escape for the emergency stop. Resume from the app popover. The download is signed and notarized by Apple.
