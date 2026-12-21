---
name: "UsageBeacon"
summary: "Tracks Cursor, Claude and Codex quotas, spending and reset times from the menu bar, a desktop widget or a floating panel."
category: "AI"
tags:
  - menu-bar
  - usage-tracking
  - monitoring
  - claude
  - cursor
  - codex
repository: "https://github.com/David-Cohen974/usage-beacon"
website: "https://david-cohen974.github.io/usage-beacon/"
license: "MIT"
licenseUrl: "https://github.com/David-Cohen974/usage-beacon/blob/main/LICENSE"
download: "https://github.com/David-Cohen974/usage-beacon/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-21"
verified: "2026-12-21"
sources:
  - "https://github.com/David-Cohen974/usage-beacon"
  - "https://github.com/David-Cohen974/usage-beacon/blob/main/LICENSE"
  - "https://github.com/David-Cohen974/usage-beacon/releases/tag/v1.3.3"
  - "https://david-cohen974.github.io/usage-beacon/privacy/"
  - "https://github.com/koative/openmacapps/pull/138"
assets:
  - path: ./assets/icon.png
    source: https://github.com/David-Cohen974/usage-beacon/releases/download/v1.3.3/UsageBeacon-1.3.3.zip
    credit: UsageBeacon contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

UsageBeacon gathers usage from Cursor, Claude and Codex in one place. You pick a provider for the menu bar meter and open its popover to compare every connected source, and the same figures can stay on screen in a desktop widget or a floating panel. When a provider reports spending, the app shows how much is left to spend per workday and adjusts that around holidays or time off from calendars you choose.

Each provider connects in its own way. Codex reuses your existing Codex sign-in through the local `codex` command. For a personal Claude or Cursor account you sign in inside the app, which keeps those session cookies in its own web storage and reads the same unofficial dashboard pages the websites use. Those connections can stop working when the sites change. Team owners can instead connect the Cursor Admin or Anthropic Admin API with a key, and a custom REST endpoint or a manual budget covers other sources. API keys are stored in the Keychain.

The figures differ by provider. Claude personal accounts show rolling usage and reset times but no daily spend or cost per prompt.

Version 1.3.3 is a universal build for macOS 14 or later, signed with a Developer ID and notarized. By default it starts at login, refreshes every minute, checks for signed Sparkle updates daily and sends crash reports to Google Firebase Crashlytics, which you can turn off. Usage analytics are off unless you turn them on. The developer runs no server of their own.
