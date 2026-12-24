---
name: "ClaudeUsageBar"
summary: "Tracks your Claude.ai five-hour and weekly usage limits in the menu bar, with threshold alerts and a popup shortcut."
category: "AI"
tags:
  - usage-tracking
  - menu-bar
  - notifications
repository: "https://github.com/Artzainnn/ClaudeUsageBar"
website: "https://claudeusagebar.com"
license: "MIT"
licenseUrl: "https://github.com/Artzainnn/ClaudeUsageBar/blob/main/LICENSE"
download: "https://github.com/Artzainnn/ClaudeUsageBar/releases/latest"
macos: "12"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Artzainnn/ClaudeUsageBar"
  - "https://github.com/Artzainnn/ClaudeUsageBar/blob/main/LICENSE"
  - "https://github.com/Artzainnn/ClaudeUsageBar/releases"
  - "https://claudeusagebar.com"
---

Press Cmd+U anywhere on your Mac to pull up your Claude.ai five-hour and weekly usage limits without opening a browser tab. A menu bar spark icon shifts between green, yellow, and red as usage climbs, and the app runs without a Dock icon. It refreshes every five minutes, displays progress bars and reset times, and sends system notifications at 25, 50, 75, and 90 percent. Pro subscribers also see weekly Sonnet usage, and reset times and pace markers cover five-hour, weekly, Sonnet, and Fable limits.

The main catch is that ClaudeUsageBar depends on Claude.ai internal API endpoints, which can change without warning and break the readout. Setting it up also requires copying the full Cookie header from a usage request in your browser's developer tools, so the app holds a live session credential. It is not affiliated with or endorsed by Anthropic.

ClaudeUsageBar requires macOS 12.0 or later, and the developer says all data stays locally on your Mac. Notifications use NSUserNotification, so no extra permission prompt is needed. If you build from source instead of using the DMG installer, you need Xcode Command Line Tools to run the included shell scripts. Releases are signed with a Developer ID and notarized.
