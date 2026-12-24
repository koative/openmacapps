---
name: "AI Switch Desktop"
summary: "Local-first desktop app for switching between saved profiles of Claude Code, Codex CLI, Gemini CLI and Antigravity CLI."
category: "Developer tools"
tags:
  - coding-agents
  - developer-utilities
  - local-first
repository: "https://github.com/burakdede/aisw-desktop"
website: "https://aiswitcher.dev"
license: "MIT"
licenseUrl: "https://github.com/burakdede/aisw-desktop/blob/main/LICENSE"
download: "https://github.com/burakdede/aisw-desktop/releases"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/burakdede/aisw-desktop"
  - "https://github.com/burakdede/aisw-desktop/blob/main/LICENSE"
  - "https://github.com/burakdede/aisw-desktop/releases"
  - "https://aiswitcher.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/burakdede/aisw-desktop/blob/main/src-tauri/icons/icon.icns"
    credit: "AI Switch Desktop contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Switch between multiple accounts for Claude Code, Codex CLI, Gemini CLI, and Antigravity CLI from one Mac window instead of juggling terminal sessions. Both this app and the `aisw` CLI share the same local profiles, so you can move between the graphical interface and the command line.

- Switch a single tool or a saved multi-tool set in one step, with rollback if a switch fails partway.
- Import profiles atomically and run serialized profile and context changes through the bundled runtime.
- Run diagnostics, verification, repair, and backup flows from the interface.
- Pick the bundled `aisw` runtime, a system install, or a custom binary path.
- Keep credentials and provider-specific authentication inside the `aisw` runtime rather than the frontend layer.

The app is in active alpha, so expect rough edges and runtime integration issues as the interface and `aisw` evolve together. If you need the most mature option, use the `aisw` CLI directly.

Separate builds ship for Apple silicon and Intel Macs under the MIT license, and the project includes a system tray. Release builds verify the pinned `aisw` binary against its published SHA-256 checksum before bundling it. An in-app updater checks for and offers newer releases once installed.
