---
name: "Lilo"
summary: "WebKit-based Mac browser with Arc-style Spaces, terminal tabs, Chrome extension support and a built-in MCP server."
category: "Internet"
tags:
  - browser
  - agents
  - privacy
alternativeTo:
  - arc
repository: "https://github.com/Alexays/Lilo"
website: "https://getlilo.app"
license: "MIT"
licenseUrl: "https://github.com/Alexays/Lilo/blob/main/LICENSE"
download: "https://github.com/Alexays/Lilo/releases/latest"
macos: "26"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Alexays/Lilo"
  - "https://github.com/Alexays/Lilo/blob/main/LICENSE"
  - "https://github.com/Alexays/Lilo/releases"
  - "https://getlilo.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Alexays/Lilo/releases/download/v0.17.0/Lilo.dmg
    credit: Lilo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Organize web pages, terminal tabs, and AI browser agents inside one sidebar. Lilo keeps Spaces with separate profiles, pinned tabs, folders, split views, and a command bar. It imports your Spaces, tabs, cookies, and history from Arc, switching from Chromium to WebKit while keeping the sidebar layout.

Lilo is in public beta, so expect rough edges and interface changes. Lilo requires macOS 26 or later. Global Privacy Control needs macOS 27. Chrome Web Store extensions install natively, though a few extension APIs still differ from Chrome.

A built-in MCP server lets outside agents such as Claude Code, Codex, or Cursor browse in an Agents Space with a throwaway profile. Lilo ships no AI of its own and prompts you before an agent sends, pays, deletes, publishes, or uploads files. Ghostty-based terminal tabs live beside pages, keep the Mac awake during long commands, and show repository diffs.

The developer says Lilo requires no account and sends no telemetry or analytics, while EasyList, EasyPrivacy, and uBlock Origin lists block ads and trackers by default. Updates arrive through signed Sparkle releases, and the repository lists every request Lilo makes on its own.
