---
name: "LaunchCorner"
summary: "Triggers apps, links, Shortcuts, scripts, window snaps, system actions, and screenshots from screen corners and edges."
category: "Utilities"
tags:
  - launcher
  - hot-corners
  - productivity
repository: "https://github.com/wenujacodes/LaunchCorner"
website: "https://github.com/wenujacodes/LaunchCorner"
license: "MIT"
licenseUrl: "https://github.com/wenujacodes/LaunchCorner/blob/main/LICENSE"
download: "https://github.com/wenujacodes/LaunchCorner/releases/latest"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/wenujacodes/LaunchCorner"
  - "https://github.com/wenujacodes/LaunchCorner/blob/main/LICENSE"
  - "https://github.com/wenujacodes/LaunchCorner/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/wenujacodes/LaunchCorner/main/LaunchCorner/Assets.xcassets/AppIcon.appiconset/512.png"
    credit: "wenujacodes"
    license: "MIT; upstream app icon, trademarks retained"
---

Flick your pointer into a screen corner or along the top, left, or right edge to fire an assigned action. You can launch apps, open links or files, run Apple Shortcuts, execute scripts, snap the front window, control system settings, or capture screenshots. A dwell-time slider tunes the trigger delay from 0 ms up to 500 ms, and the app works across multiple monitors.

Builds target Apple silicon (arm64) Macs. The app requires Accessibility access for corner detection, window snapping, and keyboard-based system actions. Screenshots trigger a Screen Recording prompt on first capture, and captures are skipped without it. Turn off matching macOS Hot Corners in System Settings so both actions do not fire together.

Scripts run headless with a 30-second timeout across Bash, AppleScript, Python, JavaScript, TypeScript, Go, Ruby, and C#. Bash, AppleScript, and Ruby are built in, while the rest need separate interpreters flagged inside the editor. Destructive actions such as emptying the Trash, shutting down, or quitting apps ask for confirmation first. LaunchCorner starts at login, hides from the Dock when closed, and offers a Liquid Glass toggle on macOS 26 and later.

If Gatekeeper blocks the first launch, right-click the app and choose Open, or click Open Anyway in System Settings. Sparkle handles automatic update checks with a manual Check Now option. The developer states there are no accounts, subscriptions, or tracking.
