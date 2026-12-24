---
name: "Gearbox"
summary: "Local task scheduler for cron-style and file-watch jobs, with retries, timeouts, a menu bar app and a CLI."
category: "Developer tools"
tags:
  - automation
  - tasks
  - terminal
  - menu-bar
repository: "https://github.com/hgayan7/gearbox"
website: "https://github.com/hgayan7/gearbox"
license: "Apache-2.0"
licenseUrl: "https://github.com/hgayan7/gearbox/blob/main/LICENSE"
download: "https://github.com/hgayan7/gearbox/releases/latest"
macos: "13"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hgayan7/gearbox"
  - "https://github.com/hgayan7/gearbox/blob/main/LICENSE"
  - "https://github.com/hgayan7/gearbox/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/hgayan7/gearbox/main/GearboxUI/Resources/AppIcon.png"
    credit: "hgayan7"
    license: "Apache-2.0 (repository); upstream app icon, trademarks retained"
---

Schedule local commands with plain-language timing, five-part cron syntax, or folder watchers instead of writing launchd plists by hand. Gearbox pairs a SwiftUI menu bar app with a command-line tool and manages background jobs through launchd.

- Timeouts stop hung processes after a set limit, retries use exponential backoff, and follow-up tasks can chain on success or failure.
- Power flags skip jobs on battery via pmset or wrap runs in caffeinate to keep your Mac awake until a task finishes.
- Export tasks to YAML or JSON, apply a Gearboxfile with pruning, and sync dotfiles with the gearbox CLI.
- Trigger, pause, or resume jobs from Apple Shortcuts or the loopback API on 127.0.0.1:43272, and trigger runs from gearbox://run URLs or failure notification actions.
- Run gearbox doctor to catch orphaned LaunchAgents, permission issues, and PATH traps, with --fix to repair them.

A rotating menu bar icon marks active runs, a countdown tracks the next job, and a red dot flags recent failures. It requires macOS 13 or later. Building from source also needs Python 3.9 or later and Xcode Command Line Tools. You can also install the app with Homebrew, though Gatekeeper may ask you to click Open Anyway in Privacy & Security on first launch.

All metadata, configurations, and run history stay in a local SQLite database at ~/.gearbox/gearbox.db. The developer says there is no cloud dependency, and the webhook server binds only to loopback.
