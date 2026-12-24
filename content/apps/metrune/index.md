---
name: "Metrune"
summary: "Notch-area workspace for Apple silicon Macs with task focus timers, Codex and GitHub activity, and periodic reports."
category: "Productivity"
tags:
  - focus
  - pomodoro
  - notch
  - github
repository: "https://github.com/TREAFREE/Metrune"
website: "https://treafree.github.io/Metrune/"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial License 1.0.0. The source is visible and may be used, changed and shared for noncommercial purposes. Commercial use needs a separate licence; the repository's SOURCE_AVAILABLE.md describes that boundary. This is not an open-source licence."
licenseUrl: "https://github.com/TREAFREE/Metrune/blob/main/LICENSE.md"
download: "https://github.com/TREAFREE/Metrune/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/TREAFREE/Metrune"
  - "https://github.com/TREAFREE/Metrune/blob/main/LICENSE.md"
  - "https://github.com/TREAFREE/Metrune/releases"
  - "https://treafree.github.io/Metrune/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/TREAFREE/Metrune/main/Distribution/Metrune.icns"
    credit: "Metrune contributors"
    license: "PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained"
---

Turn the notch area at the top of your Mac into a compact workspace for timed tasks, coding activity, and media controls. You add a task, pick a focus duration, and track running, paused, break, and completed states without counting paused time or time while the app is closed. Expanded notch views add Codex activity, GitHub contributions, and system media controls. Separate features provide brief power and Bluetooth animations, a local badge profile, and weekly or monthly image reports.

Metrune requires macOS 15 or later on Apple silicon Macs and does not support Intel Macs or Windows. External displays get a virtual top surface with configurable placement and size. The community DMG is ad-hoc signed rather than notarized, so macOS may block its first launch until you right-click the app in Finder and choose Open.

Core focus, profile, and activity data stay on your Mac with no cloud account, and diagnostics are not uploaded automatically. Optional features request permissions only when enabled. Codex integration checks limited local metadata and a read-only quota endpoint without reading prompts, answers, credentials, or source code. GitHub connects through Device Flow and keeps its token in the macOS Keychain.

Manual backups exclude credentials, prompts, clipboard data, source code, and Bluetooth history, and can be saved wherever you choose, including iCloud Drive. The interface runs in Simplified Chinese, English, and Japanese. Metrune uses the PolyForm Noncommercial License 1.0.0, so commercial use requires permission.
