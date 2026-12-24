---
name: "Battery Hog"
summary: "Menu bar monitor for battery power, per-app energy use and charge history, with drain tips. All data stays on your Mac."
category: "Utilities"
tags:
  - battery
  - menu-bar
  - system-monitoring
  - power
repository: "https://github.com/luke-fairbanks/BatteryHog"
website: "https://luke-fairbanks.github.io/BatteryHog/"
license: "MIT"
licenseUrl: "https://github.com/luke-fairbanks/BatteryHog/blob/main/LICENSE"
download: "https://github.com/luke-fairbanks/BatteryHog/releases/latest"
macos: "11"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/luke-fairbanks/BatteryHog"
  - "https://github.com/luke-fairbanks/BatteryHog/blob/main/LICENSE"
  - "https://github.com/luke-fairbanks/BatteryHog/releases"
  - "https://luke-fairbanks.github.io/BatteryHog/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/luke-fairbanks/BatteryHog/main/src/icon_1024.png"
    credit: "Luke Fairbanks"
    license: "MIT; upstream app icon, trademarks retained"
---

Track what drains your Mac's battery with live power draw in watts, memory pressure, and a charge history pulled from system logs. A native Swift monitor feeds a bundled WebKit window and menu bar item without Electron, Python, or a local server.

Per-app rankings use Estimated Impact, a relative score from current CPU and memory use rather than per-app watts. You can sort and quit apps while system processes stay protected, and choose which stats appear in the menu bar.

- Workloads groups short-lived Node, Rust, Gradle, test, and compiler tasks by project, including the coding agent that launched them.
- Insights tracks drain rate, projected runtime, charge sessions, and overnight wake-ups, while Battery shows 24-hour and 10-day charge charts and Sleep blockers flags idle-sleep assertions.
- Optional Agent Mode queues heavy commands on battery through `batteryhog-gate` and runs them unrestricted on AC power.
- An optional `enable-no-password.sh` script installs a scoped `sudoers` rule so toggling Low Power Mode skips admin prompts.

Battery Hog requires macOS 11 or later on Apple silicon. Monitoring reads only built-in macOS tools with no analytics or uploads. Its only network request checks GitHub's signed update feed manually or on an opt-in daily schedule, while Homebrew installs stay managed by `brew upgrade`. The build is notarized, so macOS opens it normally.
