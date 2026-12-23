---
name: "MPP Viewer"
summary: "Opens Microsoft Project files on a Mac as an editable Gantt chart, with network, calendar, timeline and resource views."
category: "Productivity"
tags:
  - project-management
  - planning
  - documents
  - offline
alternativeTo:
  - microsoft-project
repository: "https://github.com/ramos1053/MPP-Viewer-Mac"
website: "https://ramos1053.github.io/MPP-Viewer-Mac/"
license: "MIT"
licenseUrl: "https://github.com/ramos1053/MPP-Viewer-Mac/blob/main/LICENSE"
download: "https://github.com/ramos1053/MPP-Viewer-Mac/releases/latest"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ramos1053/MPP-Viewer-Mac"
  - "https://github.com/ramos1053/MPP-Viewer-Mac/blob/main/LICENSE"
  - "https://github.com/ramos1053/MPP-Viewer-Mac/releases/tag/v0.1.3"
  - "https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/ramos1053/MPP-Viewer-Mac/blob/main/App/Resources/AppIcon.icns", "credit": "MPP Viewer contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

MPP Viewer opens the `.mpp` files that Microsoft Project saves and shows the plan as a Gantt chart you can edit. Names, durations, dates, dependencies, notes and assignments change in the task table, and later tasks move with them.

It also reads Project XML, Primavera P6, GanttProject and Asta Powerproject files. Besides the Gantt chart there are four views:

- a timeline that fits the whole plan on screen
- a network diagram of the dependencies
- a calendar by month or by person, with warnings when someone is overbooked
- a resource sheet with rates and availability

Highlighting the critical path recalculates it as you edit. You can track planned against earned cost, export the task list as CSV and print the full chart to PDF.

The limits matter if your plan has to go back to a Microsoft Project user. Saving always produces Project XML, never `.mpp`. The scheduler also assumes a five-day week of eight-hour days and ignores holidays, so dates and the critical path can differ from what Microsoft Project calculates.

The files stay on your Mac, with no account and no telemetry. Version 0.1.3 is an early release that needs macOS 26 or later. Apple silicon and Intel have separate installers, and the Intel one has only been tested under Rosetta. Both are signed but not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
