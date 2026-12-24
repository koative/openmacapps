---
name: "CCSwitcher"
summary: "Menu bar switcher for several Claude Code accounts that keeps a backup of each login."
category: "Developer tools"
tags:
  - coding-agents
  - menu-bar
  - usage-tracking
  - homebrew
repository: "https://github.com/XueshiQiao/CCSwitcher"
website: "https://github.com/XueshiQiao/CCSwitcher"
license: "MIT"
licenseUrl: "https://github.com/XueshiQiao/CCSwitcher/blob/main/LICENSE"
download: "https://github.com/XueshiQiao/CCSwitcher/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/XueshiQiao/CCSwitcher"
  - "https://github.com/XueshiQiao/CCSwitcher/blob/main/LICENSE"
  - "https://github.com/XueshiQiao/CCSwitcher/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/XueshiQiao/CCSwitcher/releases/download/v2.1.4/CCSwitcher.dmg"
    credit: "XueshiQiao"
    license: "MIT; upstream app icon, trademarks retained"
---

When you juggle several Claude Code accounts, clicking another one in the menu bar swaps your active login without forcing a new browser sign-in. CCSwitcher backs up each account's OAuth token and `oauthAccount` block from `~/.claude.json`, then replaces both when you switch. You can also add new accounts through a background browser OAuth flow without opening a terminal.

Before switching, the app checks whether the target sign-in has ended or been refused, stopping the switch and asking you to re-authenticate. If saving your current login fails, nothing changes, and a partial keychain write rolls back. The menu bar dropdown and desktop widgets show 5-hour and weekly usage limits from the API, plus daily API-equivalent cost and activity stats from a local SQLite history. The interface obfuscates emails and account names in screenshots and updates itself with Sparkle.

Open Claude Code sessions pick up the switched login on their next API call, so end any session that should stay on the old account. If an already-open session keeps using the previous account after a switch, remove or rename `~/.claude/.credentials.json`. When a token expires, CCSwitcher runs `claude auth status` so the official CLI refreshes it. The app requires macOS 14 or later, and the first keychain read asks for permission; Always Allow stops repeat prompts. By default, it sends an anonymous `app_launched` event with app and OS version metadata to Aptabase, without credentials or usage data. Turn it off in Settings → About. Releases are signed with a Developer ID and notarized.
