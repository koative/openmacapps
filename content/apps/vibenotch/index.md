---
name: "VibeNotch"
summary: "Lists Claude, Codex and DeepSeek chats in the notch, sorted by which one is waiting for you."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - menu-bar
  - monitoring
repository: "https://github.com/foundervoskres/vibenotch"
website: "https://github.com/foundervoskres/vibenotch"
license: "MIT"
licenseUrl: "https://github.com/foundervoskres/vibenotch/blob/main/LICENSE"
download: "https://github.com/foundervoskres/vibenotch/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/foundervoskres/vibenotch"
  - "https://github.com/foundervoskres/vibenotch/blob/main/LICENSE"
  - "https://github.com/foundervoskres/vibenotch/releases/tag/v0.3.7"
assets:
  - path: ./assets/icon.png
    source: https://github.com/foundervoskres/vibenotch/blob/main/Resources/AppIcon.icns
    credit: VibeNotch contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

VibeNotch shows one dot per AI chat beside the MacBook notch, with the most urgent first. Amber means that a chat needs an answer, teal that it has finished and red that it failed. Point at the notch and a panel lists the chats by name, and a click opens the right one.

- Permission requests from the Claude desktop app show the full command with Allow and Deny. If you ignore them, Claude's own dialog appears.
- A chat counts as done only when its background commands and helpers have ended too. One that hangs can be stopped from the list.
- Claude's scheduled tasks appear with their last five runs.
- The panel also reports processor load, memory and the ports used by local development servers.
- Control+` opens it from any app.

Support differs by tool. Claude's desktop app has every feature. Claude Code in a terminal shows its requests, but you answer them there. Codex is covered inside the ChatGPT app, and the separate Codex command-line tool is not supported. DeepSeek does not reveal when it waits for a permission.

On first launch the app adds hooks to Claude's configuration and keeps a copy of the original. Remove those hooks before deleting the app by hand: the project page has the command. macOS permissions are not needed, and chats are read on the Mac only. The single network request asks GitHub for the latest version, at most every six hours.

Version 0.3.7 is notarized by Apple and needs an Apple silicon Mac with macOS 14 or later. On a display without a notch it sits in the menu bar.
