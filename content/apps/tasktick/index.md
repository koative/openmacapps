---
name: "TaskTick"
summary: "Schedules shell, Python, Ruby, and JavaScript scripts from the menu bar, with run logs and macOS notifications."
category: "Utilities"
tags:
  - automation
  - scripting
  - menu-bar
repository: https://github.com/lifedever/TaskTick
website: https://www.lifedever.com/TaskTick/
license: "GPL-3.0"
licenseUrl: https://github.com/lifedever/TaskTick/blob/main/LICENSE
download: https://github.com/lifedever/TaskTick/releases
macos: "14"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lifedever/TaskTick
  - https://github.com/lifedever/TaskTick/blob/main/LICENSE
  - https://github.com/lifedever/TaskTick/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lifedever/TaskTick/main/Sources/Resources/AppIcon.icns
    credit: "lifedever"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

When a recurring backup or cleanup script needs to run on a timer, TaskTick replaces manual crontab and launchd edits with a menu bar scheduler.

- Write scripts inline or point to local .sh, .py, .rb, or .js files.
- Pick a date, time, and repeat cycle in a Reminders-style form, or enter a cron expression directly.
- Start from built-in templates for jobs like database backups, log cleanup, and health checks, or save your own reusable scripts with notes and categories.
- Import existing jobs from your system crontab with one click.
- Check stdout, stderr, exit codes, and run duration for each job, and turn on per-task macOS notifications for success or failure.

While a task with a timeout is running, TaskTick stops the Mac from idling to sleep until the run finishes or times out. The display still turns off, and closing the lid or choosing Sleep still works as usual. Tasks with no timeout do not trigger this behavior.

TaskTick requires macOS 14 or later and ships separate Apple silicon and Intel builds on GitHub Releases and via Homebrew. It supports English and Simplified Chinese, switchable inside the app, and checks GitHub Releases for updates. On first launch, right-click TaskTick.app and choose Open, or clear the quarantine attribute in Terminal.
