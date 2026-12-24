---
name: "CodexReserve"
summary: "Menu bar rings showing your Codex 5-hour and weekly limits, with reset times, refreshed in the background."
category: "Developer tools"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - monitoring
repository: "https://github.com/yourarnav/CodexReserve"
website: "https://github.com/yourarnav/CodexReserve"
license: "MIT"
licenseUrl: "https://github.com/yourarnav/CodexReserve/blob/main/LICENSE"
download: "https://github.com/yourarnav/CodexReserve/releases"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yourarnav/CodexReserve"
  - "https://github.com/yourarnav/CodexReserve/blob/main/LICENSE"
  - "https://github.com/yourarnav/CodexReserve/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/yourarnav/CodexReserve/main/Resources/AppIcon.icns"
    credit: "Arnav Attri"
    license: "MIT; upstream app icon, trademarks retained"
---

Glance at two colored rings while coding to check whether you have Codex room left before starting another task. CodexReserve draws a green ring for the 5-hour limit and a blue ring for the weekly limit, showing only the weekly ring on Pro accounts without a 5-hour window. Hover over the icon for exact numbers and reset times.

The native SwiftUI and AppKit app refreshes quietly in the background and plays a chime as limits run low. Fetches are capped at four tries within a 20-second deadline, and quitting Codex hides the ring while CodexReserve keeps running until Codex relaunches. On a 401 error, it re-reads `auth.json` once before asking you to sign in again.

It requires macOS 14 or later and a Codex account signed in at least once. You can install it with Homebrew (`brew install --cask yourarnav/tap/codexreserve`) or build from source with Xcode 26 or later. It does not track other AI tools, API spend, or token history.

Because the release is self-signed and not notarized, macOS may label it damaged on first launch; clear the quarantine flag once with `xattr -dr com.apple.quarantine /Applications/CodexReserve.app` before opening it. This unofficial app is not affiliated with OpenAI and may break if OpenAI changes its usage endpoint.
