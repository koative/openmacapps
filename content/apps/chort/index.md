---
name: "chort"
summary: "Gives coding agents a design canvas made of real HTML, where you steer their work with pinned comments."
category: "Design"
tags:
  - design
  - html
  - ui-design
  - coding-agents
  - mcp
repository: https://github.com/deeflect/chort
website: https://chort.design
license: "AGPL-3.0-only"
licenseUrl: https://github.com/deeflect/chort/blob/main/LICENSE
download: https://github.com/deeflect/chort/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: deeflect/tap/chort
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/deeflect/chort
  - https://github.com/deeflect/chort/blob/main/LICENSE
  - https://github.com/deeflect/chort/releases/tag/v0.1.22
  - https://chort.design
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/deeflect/chort/releases/download/v0.1.22/chort-0.1.22-mac-arm64.dmg
    credit: chort contributors
    license: AGPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

chort is a canvas where a coding agent draws screens in real HTML and CSS while you watch. You pin a comment to an element, ask the agent to fix it, and undo its last turn if the result is wrong.

Agents connect through an MCP server that runs on your Mac. The settings page can set up Claude Code, Codex, Gemini CLI, OpenCode and a few others. You need one of them, since chort has no model built in.

- Checks run in a real browser engine and report overflow, clipped text, poor contrast, small click targets and uneven alignment as text the agent can act on.
- Code Mode opens a local React, Vite or Next.js project on the canvas and writes your edits back to the source files.
- Boards can be exported as JSX or Tailwind, and design tokens move along with them.
- A design-system check looks for raw controls, duplicated markup and unused parts.

Boards are plain files in your Documents folder, with Git keeping the history. There is no account. Nothing leaves the Mac through chort itself, although the agent you connect sends what it reads to its own provider.

The app is a beta at version 0.1.22, so formats and features may still change. The download is around 300 MB and includes its own copy of Chromium. It needs Apple silicon, and the Homebrew cask asks for macOS 14. The build is signed and notarized.
