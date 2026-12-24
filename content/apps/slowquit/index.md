---
name: "SlowQuit"
summary: "Holds back Cmd-Q, and optionally Cmd-W, until you press it for a set delay."
category: "Utilities"
tags:
  - keyboard-shortcuts
  - menu-bar
  - keyboard
repository: "https://github.com/dudukee/SlowQuit"
website: "https://github.com/dudukee/SlowQuit"
license: "MIT"
licenseUrl: "https://github.com/dudukee/SlowQuit/blob/main/LICENSE"
download: "https://github.com/dudukee/SlowQuit/releases/latest"
macos: "12"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/dudukee/SlowQuit"
  - "https://github.com/dudukee/SlowQuit/blob/main/LICENSE"
  - "https://github.com/dudukee/SlowQuit/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/dudukee/SlowQuit/main/SlowQuit/Assets.xcassets/AppIcon.appiconset/icon-512%402x.png"
    credit: "dudukee and SlowQuit contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold Cmd-Q instead of tapping it so a stray keystroke does not close your active app. A circular indicator fills on screen during the delay, defaulting to one second and adjustable from 0.5 to 3 seconds. Letting go early cancels the quit. An optional SlowClose setting, off by default, adds the same guardrail to Cmd-W.

SlowQuit requires macOS 12 or later and Accessibility permission to intercept keyboard events before they reach other apps. After enabling Accessibility, you must restart the app. Because the DMG is not notarized, Gatekeeper warns on first launch; allow it with Open Anyway in System Settings or right-click Open.

From the menu bar you can pause protection, turn on launch at login, and check for updates manually. App list modes apply the delay globally, only to whitelisted apps, or to every app except blacklisted ones. The interface supports English and Simplified Chinese.

Everything runs locally, and the developer says SlowQuit sends no telemetry or usage tracking. The maintainer treats the project mainly as a personal tool, so bug fixes are best effort with no promised response time or schedule.
