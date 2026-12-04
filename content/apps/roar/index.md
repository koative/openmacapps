---
name: "Roar"
summary: "A Chromium browser with a sidebar, Spaces and a built-in MCP server, so coding agents can work in your logged-in tabs."
category: "Internet"
tags:
  - browser
  - mcp
  - coding-agents
  - spaces
alternativeTo:
  - arc
repository: https://github.com/roarbrowser/roar
website: https://roarbrowser.app
license: "MIT"
licenseUrl: https://github.com/roarbrowser/roar/blob/main/LICENSE
download: https://github.com/roarbrowser/roar/releases/latest
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "roarbrowser/tap/roar"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/roarbrowser/roar", "https://github.com/roarbrowser/roar/blob/main/LICENSE", "https://github.com/roarbrowser/roar/blob/main/README.md", "https://github.com/roarbrowser/roar/blob/main/docs/features.md", "https://github.com/roarbrowser/roar/releases/tag/v1.43.11", "https://roarbrowser.app", "https://github.com/roarbrowser/homebrew-tap/blob/main/Casks/roar.rb", "https://arc.net/"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/roarbrowser/roar/blob/main/resources/roar.icns
    credit: Roar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Roar is a Chromium browser that lets a coding agent work in the same window you browse in. Connect Claude Code, Codex, Cursor or another MCP client from the welcome page, and the agent opens pages as ordinary sidebar tabs in a named group per task, where you can watch it, take over or close them.

The agent works with your existing logins. Each agent sees only the pages it opened plus your own tabs, and one click on a space's sidebar dot closes that space to agents, which the browser enforces itself. The agent can also ask you a question with buttons in the sidebar, post a card when it is done or stuck, and stop the moment you click.

Away from agents it is a full browser.

- Spaces, each with its own logins, switched with Control and a number.
- A vertical sidebar, split view and a command bar.
- Chrome extensions, with uBlock Origin Lite built in.
- Import of spaces and pinned tabs from Arc, and of data from Chrome, Safari, Firefox, Edge or Dia.

Arc set the pattern of a tab sidebar and Spaces before The Browser Company put it into maintenance in May 2025. Roar keeps that layout under the MIT license and adds the agent side, which Arc never had.

Current releases need macOS 13 or later on Apple silicon and are signed and notarized; the last Intel build was 1.7.3. A stable update ships weekly, with optional beta builds most days. Windows builds are an unsigned preview.
