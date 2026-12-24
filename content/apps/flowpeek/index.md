---
name: "FlowPeek"
summary: "Draws Mermaid diagrams you point at in terminals, editors, and docs without leaving the page."
category: "Developer tools"
tags:
  - diagrams
  - markdown
  - menu-bar
  - accessibility
repository: "https://github.com/FlowPeek/flowpeek"
website: "https://flowpeek.github.io/flowpeek/"
license: "MIT"
licenseUrl: "https://github.com/FlowPeek/flowpeek/blob/main/LICENSE"
download: "https://github.com/FlowPeek/flowpeek/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/FlowPeek/flowpeek"
  - "https://github.com/FlowPeek/flowpeek/blob/main/LICENSE"
  - "https://github.com/FlowPeek/flowpeek/releases"
  - "https://flowpeek.github.io/flowpeek/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/FlowPeek/flowpeek/releases/download/v0.27.0/FlowPeek-0.27.0.dmg
    credit: FlowPeek contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold Option and point at a Mermaid code block, then press Space to see the drawn diagram over the page. That gesture stays off until you enable it after granting Accessibility permission. Copying a diagram raises a menu-bar badge, selecting text shows a button, and `.mmd` or `.mermaid` files open in Quick Look.

In Terminal, iTerm2, and Ghostty, FlowPeek frames printed diagrams and rejoins wrapped lines from coding agents like Claude Code or Codex. Ghostty full-screen apps like vim or `less` work too. VS Code and its forks need `editor.accessibilitySupport` set to `on`, and Sublime Text needs an optional plugin. You can zoom, pan, copy images, or export PNG, PDF, and SVG files.

Press Option-Shift-Command-H to search past diagrams saved locally in Application Support. When exact text misses, the macOS language model finds the three closest matches on your Mac.

FlowPeek runs on macOS 14 or later on Apple silicon or Intel. Accessibility is the only requested permission; without it, copying diagrams still works. Mermaid is bundled locally, so rendering sends no network requests. The optional AI generator stays off until you switch it on, and sends data only when you press Generate using your own key. The build is notarized, so macOS opens it normally.
