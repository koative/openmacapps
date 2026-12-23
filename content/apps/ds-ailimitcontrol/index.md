---
name: "DS AiLimitControl"
summary: "Shows how much of your weekly Claude and ChatGPT Codex limits is left, in the menu bar."
category: "Developer tools"
tags:
  - usage-tracking
  - claude-code
  - coding-agents
  - menu-bar
  - notifications
repository: "https://github.com/dstudiolabs/ds-ailimitcontrol"
website: "https://dstudio.com.ua/soft/ds-ailimitcontrol/"
license: "MIT"
licenseUrl: "https://github.com/dstudiolabs/ds-ailimitcontrol/blob/main/LICENSE"
download: "https://github.com/dstudiolabs/ds-ailimitcontrol/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
homebrew: "dstudiolabs/tap/ds-ailimitcontrol"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/dstudiolabs/ds-ailimitcontrol"
  - "https://github.com/dstudiolabs/ds-ailimitcontrol/blob/main/LICENSE"
  - "https://github.com/dstudiolabs/ds-ailimitcontrol/releases/tag/v1.0.1"
  - "https://dstudio.com.ua/soft/ds-ailimitcontrol/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/dstudiolabs/ds-ailimitcontrol/releases/download/v1.0.1/DS-AiLimitControl.zip"
    credit: "DStudio"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Two short figures in the menu bar, such as C 79% and G 45%, tell you how much of this week's Claude and ChatGPT allowance remains. Click them for the day and hour the week resets and what is left of the current five-hour window. If your plan has separate limits for Opus or Sonnet, those are listed too. One setting switches the display from what is left to what is used.

DS AiLimitControl sends a notification when you pass 75 percent of the weekly limit and another at 90 percent. Each comes once a week, so it does not keep nagging.

There is nothing to sign in to. The app uses the login that Claude Code and Codex have already stored on your Mac, which means at least one of those tools has to be installed and signed in. If it finds no login, it shows the steps to create one. You should know what that involves:

- It reads the stored access tokens and uses them to ask Anthropic and OpenAI for your usage, every five minutes and whenever you open the panel.
- It does not refresh the tokens, so it cannot sign you out of the tools.
- The developer runs no server of its own for the app.

It covers subscription limits only, not the cost of API keys, and it does not support other services. The app is unofficial and not connected with Anthropic or OpenAI, so a change on their side can stop the figures from loading.

Version 1.0.1 is a notarized universal build for macOS 14 or later, with an interface in 17 languages. A Windows version is on the same release page, but this repository holds only the source of the Mac app.
