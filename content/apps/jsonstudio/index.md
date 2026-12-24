---
name: "JsonStudio"
summary: "Local JSON workspace to format, inspect, compare, convert, validate and pull JSON out of log lines."
category: "Developer tools"
tags:
  - developer-utilities
  - local-first
  - cross-platform
repository: "https://github.com/sundegan/JsonStudio"
website: "https://jsonstudio.js.org/"
license: "Apache-2.0"
licenseUrl: "https://github.com/sundegan/JsonStudio/blob/main/LICENSE"
download: "https://github.com/sundegan/JsonStudio/releases"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sundegan/JsonStudio"
  - "https://github.com/sundegan/JsonStudio/blob/main/LICENSE"
  - "https://github.com/sundegan/JsonStudio/releases"
  - "https://jsonstudio.js.org/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/sundegan/JsonStudio/releases/download/v1.5.1/Json.Studio_1.5.1_macos_aarch64.dmg"
    credit: "JsonStudio contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Paste raw API responses, escaped strings, or messy log lines into JsonStudio to format and inspect them offline on your Mac. The developer says it keeps sensitive data on your machine, with tabs, drag-and-drop files, and clipboard formatting.

- Handle standard JSON, JSON5-like snippets, escaped JSON strings, repairable fragments, JSONL/NDJSON files, and mixed log text.
- Edit and rearrange nested structures in Tree View, or inspect and edit arrays in Grid View.
- Run queries, diff two payloads, convert formats, validate against a schema, and generate typed code.
- Keep work organized across multiple tabs with reusable file tabs, unsaved-change prompts, and optional auto-save.
- Adjust themes, fonts, spacing, global shortcuts, and custom keybindings in settings.

Separate builds cover Apple Silicon (aarch64) and Intel (x64) Macs. Releases also install via Homebrew, curl, or an npm package that requires Node.js 20 or later. Those installers verify release checksums, track managed installs, and preserve user data across updates.

Current macOS builds are not notarized with Apple Developer ID. On first launch, macOS may block the app, requiring right-click Open or approval in System Settings under Privacy & Security.
