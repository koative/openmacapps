---
name: "Old Launchpad"
summary: "Standalone SwiftUI replacement for the classic Launchpad grid, with folders, drag-to-reorder and inline search."
category: "Utilities"
tags:
  - launcher
  - customization
  - native
alternativeTo:
  - launchpad
repository: "https://github.com/netsvetaev/Old-Launchpad"
website: "https://github.com/netsvetaev/Old-Launchpad"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/netsvetaev/Old-Launchpad/blob/main/LICENSE"
download: "https://github.com/netsvetaev/Old-Launchpad/releases"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/netsvetaev/Old-Launchpad"
  - "https://github.com/netsvetaev/Old-Launchpad/blob/main/LICENSE"
  - "https://github.com/netsvetaev/Old-Launchpad/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/netsvetaev/Old-Launchpad/main/Old%20Launchpad/Assets.xcassets/AppIcon.appiconset/1024-mac.png"
    credit: "Art Netsvetaev"
    license: "BSD-3-Clause; upstream app icon, trademarks retained"
---

Open a full-screen grid of your apps, seven across and five down, much like the Launchpad that macOS used to have. Press Escape or click empty space to close it. The app keeps its own layout and does not touch Apple's database.

macOS does not expose Hot-Corner APIs to third-party apps, so triggering it from a corner needs BetterTouchTool, Better Snap Tool, or Raycast. The author calls it a vibe-coded ChatGPT project with no committed roadmap.

Drag icons to reorder them, or hover one over another for three seconds to create or fill a folder. You can drag icons out to a neighbor slot, filter apps from the top search bar, and swipe across pages kept separate by empty placeholders.

The app watches /Applications and ~/Applications for added or deleted apps and writes its layout to ~/Library/Application Support/Dock/launchpad_layout.json. The release zip needs macOS 15.5 or later. It is ad-hoc signed and not notarized, so you have to allow the first launch in System Settings. Building from source needs Xcode 15 and macOS 13 or later.
