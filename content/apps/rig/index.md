---
name: "Rig"
summary: "Ghostty sidecar that starts, focuses and arranges terminal sessions for projects and coding agents."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - window-management
  - automation
repository: "https://github.com/backnotprop/rig"
website: "https://github.com/backnotprop/rig"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/backnotprop/rig/blob/main/LICENSE"
download: "https://github.com/backnotprop/rig/releases/latest"
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/backnotprop/rig"
  - "https://github.com/backnotprop/rig/blob/main/LICENSE"
  - "https://github.com/backnotprop/rig/blob/main/LICENSE-APACHE"
  - "https://github.com/backnotprop/rig/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/backnotprop/rig/main/Rig/Assets.xcassets/AppIcon.appiconset/icon_256x256.png"
    credit: "backnotprop"
    license: "MIT OR Apache-2.0; upstream app icon, trademarks retained"
---

When you juggle coding agents across several projects, Rig sits beside Ghostty to launch, focus, and organize those terminal sessions.

- Starts Ghostty sessions for the coding harnesses you configure.
- Lists session windows in a floating side panel and switches straight to each session's Space.
- Arranges managed Ghostty windows in grid, cascade, side-by-side, or fill-screen layouts.
- Detects local servers started inside sessions and opens their clickable URLs beside the terminal on the current desktop.

Rig controls real Ghostty windows through Ghostty AppleScript and macOS Accessibility APIs. You need Ghostty installed, Accessibility permission for arranging windows, and Automation permission to control Ghostty. Release builds preserve the Apple Events entitlement so macOS 26 prompts for Automation permission properly. The build is notarized, so macOS opens it normally.

Runtime session state stays in memory, so Ghostty window IDs and Accessibility references do not persist if Rig or Ghostty restarts. The source is dual-licensed under MIT and Apache-2.0.
