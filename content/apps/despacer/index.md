---
name: "Despacer"
summary: "Repairs commands you copy from Claude Code or Codex in a terminal, so they paste as one line instead of broken pieces."
category: "Developer tools"
tags:
  - clipboard
  - terminal
  - claude-code
  - coding-agents
  - menu-bar
repository: "https://github.com/MattSenter/despacer"
website: "https://github.com/MattSenter/despacer"
license: "MIT"
licenseUrl: "https://github.com/MattSenter/despacer/blob/main/LICENSE"
download: "https://github.com/MattSenter/despacer/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/MattSenter/despacer"
  - "https://github.com/MattSenter/despacer/blob/main/LICENSE"
  - "https://github.com/MattSenter/despacer/releases/tag/v1.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/MattSenter/despacer/blob/main/Resources/AppIcon-1024.png
    credit: Despacer contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Copy a long command from Claude Code or Codex in your terminal, and Despacer puts it back together before you paste. Those tools break long lines themselves and add real line breaks and indents, which is why a copied command often arrives in pieces and fails.

There is nothing to press. The app watches the clipboard and acts only when the text came from a terminal. It first joins lines that were clearly cut at the window's width. A moment later it looks for the original text in the session files that Claude Code and Codex keep on your Mac, and uses the exact version if it finds one.

- Terminal, iTerm2, Ghostty, Warp, kitty, Alacritty, WezTerm, Hyper, Tabby and Rio are recognized, and you can add other apps.
- Text that was never broken stays as it is.
- Undo Last Fix restores what you copied.
- A list of the last ten fixes offers both the original and the repaired version.

Reading the session files means Despacer can see your conversations with those agents. You can switch that off and rely on the line rules, which get most commands right but can misjudge a selection that starts in the middle of a line. The app has no network access.

It lives in the menu bar and can hide its icon there. A command-line version comes with it. macOS may ask whether Despacer can read the clipboard, and the Permissions pane shows the current state. Version 1.0 runs on Apple silicon and Intel with macOS 14 or later and is notarized by Apple.
