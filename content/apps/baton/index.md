---
name: "baton"
summary: "Moves Claude Code and Claude Desktop to another of your accounts when one reaches its usage limit."
category: "Developer tools"
tags:
  - account-switcher
  - claude-code
  - coding-agents
  - usage-tracking
  - menu-bar
repository: "https://github.com/DogukanK/baton"
website: "https://baton.kurnaz.dev"
license: "MIT"
licenseUrl: "https://github.com/DogukanK/baton/blob/main/LICENSE"
download: "https://github.com/DogukanK/baton/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: dogukank/tap/baton
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/DogukanK/baton"
  - "https://github.com/DogukanK/baton/blob/main/LICENSE"
  - "https://github.com/DogukanK/baton/releases/tag/v0.2.0"
  - "https://baton.kurnaz.dev"
  - "https://github.com/DogukanK/baton/blob/main/SECURITY.md"
  - "https://github.com/DogukanK/baton/blob/main/docs/ARCHITECTURE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/DogukanK/baton/releases/download/v0.2.0/baton.dmg
    credit: baton contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

If you pay for more than one Claude subscription, baton watches the limits and switches accounts for you. It reads the five-hour and seven-day usage of each account every minute. At 95 percent, or at a level you set, it moves to the account with the most room.

Claude Code changes over in place, and running sessions carry on under the new account within about half a minute. Claude Desktop has to restart, so baton waits until no session is busy and you have stepped away from it. The menu bar shows when a switch is pending, and you can do it now or put it off.

- Accounts can be renamed, ordered or left out of automatic switching.
- Sessions from the Code tab are copied to every account, while ordinary chats stay with the account they began in.
- A `baton` command does the same jobs from a terminal.
- With an optional hook, a session stopped by the limit continues by itself after the switch.

Know what you hand over. baton needs access to two Keychain items that hold your Claude sign-ins, and it swaps the login cookies of Claude Desktop. It relies on undocumented parts of both apps, so an update to either can break it. If a check fails, it stops switching Desktop. Whether several subscriptions fit Anthropic's terms is for you to settle.

baton needs macOS 13 or later and is a notarized universal app. It starts at login and looks on GitHub for a new version once a day.
