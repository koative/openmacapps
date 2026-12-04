---
name: "Meridian"
summary: "Chromium browser with Arc's sidebar, Spaces, Boosts and a one-click Arc import, plus optional tools for AI coding agents."
category: "Internet"
tags:
  - browser
  - chromium
  - vertical-tabs
  - coding-agents
  - mcp
alternativeTo:
  - arc
repository: "https://github.com/Undermove/meridian-browser"
website: "https://meridianbrowser.app"
license: "MIT"
licenseUrl: "https://github.com/Undermove/meridian-browser/blob/main/LICENSE"
download: "https://github.com/Undermove/meridian-browser/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "undermove/tap/meridian"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Undermove/meridian-browser"
  - "https://github.com/Undermove/meridian-browser/blob/main/LICENSE"
  - "https://github.com/Undermove/meridian-browser/releases/tag/v1.5.11"
  - "https://github.com/Undermove/homebrew-tap/blob/main/Casks/meridian.rb"
  - "https://meridianbrowser.app"
  - "https://arc.net/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Undermove/meridian-browser/blob/main/build/icon.icns
    credit: Meridian contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Meridian keeps your tabs in a sidebar on the left or right and splits browsing into Spaces, each with its own colour, icon and browser profile. Press Control and a number to switch Space, or Command-T for a bar that searches open tabs, history, the archive and the web in one list. The engine is a patched Chromium 159, so Chrome extensions, Google sign-in and passkeys work as they do in Chrome.

Arc users can bring a whole setup across in one step: Spaces, pinned tabs, folders, Favorites, history, Boosts, saved passwords and logins. Chrome profiles import the same way. The Arc habits come with it:

- Pinned tabs that remember their home page, and a Today list that archives itself after 12 hours.
- Peek, which opens links from pinned tabs in an overlay, and a little window for links from other apps.
- Split view, per-site Boosts with your own CSS or JavaScript, and rules that send links to a chosen Space.
- Built-in ad and tracker blocking.

The agent tools are optional. A Workbench tab holds a file tree, an editor and terminals with launchers for Claude Code, Codex and other coding agents. A local MCP server lets those agents read and drive tabs at an access level you set.

Arc is the closest comparison, and its developer has announced that it stops working on December 22, 2026. Meridian keeps the same layout but adds no sync service and no password manager of its own yet. Version 1.5.11 is for Apple silicon Macs on macOS 13 or later, and it is signed and notarized. Intel Macs and Linux are not supported, and a Windows build is also available.
