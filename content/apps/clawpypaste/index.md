---
name: "clawpypaste"
summary: "Lists the code, tables and text blocks from your Claude Code sessions and copies them formatted for Slack, Google Docs or Mail."
category: "Developer tools"
tags:
  - claude-code
  - clipboard
  - markdown
  - menu-bar
  - coding-agents
repository: "https://github.com/krisbradley/clawpypaste"
website: "https://krisbradley.github.io/clawpypaste/"
license: "MIT"
licenseUrl: "https://github.com/krisbradley/clawpypaste/blob/main/LICENSE"
download: "https://github.com/krisbradley/clawpypaste/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "krisbradley/tap/clawpypaste"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/krisbradley/clawpypaste"
  - "https://github.com/krisbradley/clawpypaste/blob/main/LICENSE"
  - "https://github.com/krisbradley/clawpypaste/releases/tag/v0.4.17"
  - "https://github.com/krisbradley/homebrew-tap/blob/master/Casks/clawpypaste.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/krisbradley/clawpypaste/releases/download/v0.4.17/clawpypaste.zip
    credit: clawpypaste contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

clawpypaste solves one annoyance of working in Claude Code: getting its answers out of the terminal in usable shape. Click the crab in the menu bar or press Control-Option-V, and a popover lists every block from your current session, such as code, tool output, file paths, URLs, tables and whole messages. Press Return and the block is on the clipboard.

The copy is formatted for where it goes. A Markdown table becomes a real table in Slack, Google Docs or Mail, prose arrives as rich text instead of asterisks, and raw Markdown is a right-click away. Slack gets its own table form when it was the frontmost app.

- Command-1 to Command-9 copy the visible blocks, and Command-Return pastes straight into the app you came from.
- Command-click several blocks to copy them as one, in the order you clicked.
- Starred blocks form a snippet library, and blocks with `{{placeholder}}` fields open a form to fill in.
- A session menu switches sessions and searches every past one.

It reads the session files Claude Code already writes, so there is no plugin and no terminal scraping. A command-line tool comes with the app.

clawpypaste needs macOS 13 or later and ships as a Universal build for Apple silicon and Intel, signed and notarized. A Homebrew tap from the developer installs it too.
