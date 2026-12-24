---
name: "StableBar"
summary: "Configurable macOS menu bar built from widgets, popups and themes, with AeroSpace, yabai or OmniWM support."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - widgets
  - window-management
repository: "https://github.com/stablebox/StableBar"
website: "https://stablebar.app"
license: "MIT"
licenseUrl: "https://github.com/stablebox/StableBar/blob/main/LICENSE"
download: "https://github.com/stablebox/StableBar/releases/latest"
homebrew: "stablebar"
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/stablebox/StableBar"
  - "https://github.com/stablebox/StableBar/blob/main/LICENSE"
  - "https://github.com/stablebox/StableBar/releases"
  - "https://stablebar.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stablebox/StableBar/releases/download/v0.12.0-beta.20261107173938.631/StableBar.dmg
    credit: StableBar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Right-click the bar and choose Edit Bar in Place to drag, add, or remove widgets with undo, without writing scripts. StableBar provides a configurable macOS menu bar, giving each display its own bar with room for the notch. Built-in widgets put the active app, calendar, system stats, and playback controls in reach.

- Workspaces follow AeroSpace, yabai, OmniWM, Rift, or KiwiDesk, with an opt-in macOS Spaces source when you skip a window manager.
- Any command printing text or JSON becomes a widget that updates on a timer or on events.
- Popups show graphs, lists, and controls, and the shelf adds previews, quick actions, and multi-item staging.
- Nine themes ship included, and the Store lists each package's commands, hosts, and permissions before anything runs.

Change content, appearance, and behavior in Settings with undo and redo, or edit `~/.config/stablebar/config.json` with JSON schema completion and validation. If a saved edit is invalid, StableBar keeps your last working bar. Widget scripts also get a local state folder that stays on your Mac.

StableBar requires macOS 14 or later on Apple silicon. Releases update themselves, and the user guide explains permissions and beta updates.
