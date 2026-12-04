---
name: "Blitz"
summary: "Submits iOS apps to App Store Connect and lets AI agents drive simulators, TestFlight and in-app purchases through MCP."
category: "Developer tools"
tags:
  - ios
  - xcode
  - mcp
  - coding-agents
  - simulators
repository: "https://github.com/blitzdotdev/blitz-mac"
website: "https://blitz-mac.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/blitzdotdev/blitz-mac/blob/master/LICENSE"
download: "https://github.com/blitzdotdev/blitz-mac/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/blitzdotdev/blitz-mac"
  - "https://github.com/blitzdotdev/blitz-mac/blob/master/LICENSE"
  - "https://github.com/blitzdotdev/blitz-mac/releases/tag/v1.0.35"
  - "https://blitz-mac.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/blitzdotdev/blitz-mac/blob/master/src/resources/blitz-icon.png
    credit: "Blitz contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Blitz takes care of the App Store Connect side of shipping an iOS app from a Mac window, and hands the same controls to AI coding agents. You can submit a build for review, manage versions, pricing and store listings, create in-app purchases and subscriptions, and upload screenshots for every required device size and locale.

It also adds TestFlight testers and builds. It boots the iOS Simulator and drives it with touches and swipes while showing its screen live. About 35 of these actions are available as an MCP server, so Claude Code, Codex, Cursor or another MCP client can carry a submission from start to finish. Blitz bundles asc-cli, a command-line tool for App Store Connect jobs the window does not cover, and shares its sign-in with it.

All of this works against your own App Store Connect account. Blitz needs macOS 14 or later. The installer package is for Apple silicon and is notarized. Intel Macs get a separate zip, signed with a Developer ID but not notarized, so Gatekeeper may stop it on first launch. Version 1.0.35, from April 2026, is the latest release.
