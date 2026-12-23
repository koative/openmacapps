---
name: "UsageSwitch"
summary: "Shows how much of your Claude, Codex and other AI coding limits is left, and swaps between accounts on request."
category: "Developer tools"
tags:
  - "menu-bar"
  - "usage-tracking"
  - "coding-agents"
  - "claude-code"
repository: "https://github.com/deximple/usageswitch"
website: "https://github.com/deximple/usageswitch"
license: "MIT"
licenseUrl: "https://github.com/deximple/usageswitch/blob/main/LICENSE"
download: "https://github.com/deximple/usageswitch/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/deximple/usageswitch"
  - "https://github.com/deximple/usageswitch/blob/main/PRIVACY.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/deximple/usageswitch/releases/download/v2.6.4/UsageSwitch-2.6.4.dmg
    credit: deximple
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

UsageSwitch lists your AI coding accounts in the menu bar with the share of each limit you have left and the time until it resets. Claude and Codex appear as soon as you are signed in to their command-line tools. Seven more, including Gemini, GitHub Copilot, Grok and Devin, stay off until you enable each one, and a dialog says what will be read.

If you have several accounts, a click changes between them. For Claude Desktop, the app swaps the saved sign-in, restarts Claude, confirms the account and rolls back if something fails. Codex accounts get folders of their own and can run side by side in separate windows.

A Guide tab suggests which account and model fit the work ahead. It bases this on the local logs of Claude and Codex, which are always read. It never switches, starts or signs in to anything by itself.

- Saved Claude accounts show no numbers until you link each to a Claude Code profile.
- The API tab estimates spending against a budget you set.
- A command prints the same readings as JSON.

The app handles your sign-ins, so consider what that means. It works with the credentials those tools already store on your Mac, and saved Claude sign-ins stay on disk in the encrypted form Claude uses. The developer says there is no telemetry. Check that using more than one account is allowed under each provider's terms.

You need existing accounts with those services. The app is notarized, runs on Apple silicon and Intel with macOS 15 or later, and comes in five languages.
