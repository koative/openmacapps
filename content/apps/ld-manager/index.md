---
name: "LD Manager"
summary: "Lists every LaunchAgent and LaunchDaemon with its real state, explains why a job fails and edits plists safely."
category: "Developer tools"
tags:
  - developer-utilities
  - automation
  - menu-bar
  - monitoring
repository: "https://github.com/roeehrl/ldmanager"
website: "https://codonic.dev/apps/ldmanager"
license: "MIT"
licenseUrl: "https://github.com/roeehrl/ldmanager/blob/main/LICENSE"
download: "https://github.com/roeehrl/ldmanager/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/roeehrl/ldmanager"
  - "https://github.com/roeehrl/ldmanager/blob/main/LICENSE"
  - "https://github.com/roeehrl/ldmanager/releases/tag/v0.1.5"
assets:
  - path: ./assets/icon.png
    source: https://github.com/roeehrl/ldmanager/blob/main/App/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png
    credit: LD Manager contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LD Manager shows the launchd jobs on your Mac and tells you in plain words why one is not running. It joins every layer launchd keeps: the plist on disk, whether the job is loaded, its enable or disable override, the Login Items switch, the PID, launch count and last exit code.

Jobs are grouped into your own agents, agents for all users, system daemons, and Apple's own, which are read-only. Each gets one status, such as running, waiting, failed, disabled or invalid.

- The Doctor checks for invalid plists, missing labels, programs that are missing, not executable or quarantined, wrong permissions and restart loops, and offers a fix for each.
- Schedules and exit codes are translated, so a calendar interval reads as "Mondays at 09:30" and exit 78 is explained.
- Editing happens in a form, a keys view or raw XML. Unknown keys survive, every save shows a diff first, and a backup is kept.
- A menu bar extra holds pinned jobs, and the bundled `ldm` command runs the same checks from Terminal with JSON output.

macOS has no built-in window for any of this, only the `launchctl` command and System Settings' Login Items list. The app is early, at version 0.1.5. The disk image is notarized, built for Apple silicon, and needs macOS 26 or later. Changes to system daemons go through the macOS administrator prompt, or through an optional helper you approve once.
