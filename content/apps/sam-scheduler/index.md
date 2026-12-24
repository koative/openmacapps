---
name: SAM Scheduler
summary: Builds critical path schedules with Gantt charts, resources and costs, and reads and writes XER files.
category: Productivity
tags:
  - project-management
  - gantt
  - critical-path
  - construction
  - rust
alternativeTo:
  - microsoft-project
repository: https://github.com/SamandSain/sam-scheduler
website: https://samandsain.com/software
license: GPL-3.0
licenseUrl: https://github.com/SamandSain/sam-scheduler/blob/main/LICENSE
download: https://github.com/SamandSain/sam-scheduler/releases/latest
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: '2026-12-24'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/SamandSain/sam-scheduler
  - https://github.com/SamandSain/sam-scheduler/blob/main/LICENSE
  - https://github.com/SamandSain/sam-scheduler/releases
  - https://github.com/SamandSain/sam-scheduler/blob/main/PRIVACY.md
  - https://github.com/SamandSain/sam-scheduler/blob/main/docs/known-differences.md
  - https://github.com/SamandSain/sam-scheduler/blob/main/macos/build-mac.sh
assets:
  - path: ./assets/icon.png
    source: https://github.com/SamandSain/sam-scheduler/blob/02885969d98798df15d0d8274d87dad783221482/packaging/windows/sam-scheduler.ico
    credit: Sam&Sain Software (SAM Scheduler)
    license: GPL-3.0; upstream app icon, converted from the .ico file the Mac build also uses, trademarks retained
---

SAM Scheduler plans projects the way construction planners do. You enter activities, link them and press F9, and it works out the dates, the float and the critical path. The result appears as a table beside a Gantt chart.

Many people will come to it with an existing schedule. It imports XER and XML files, keeps the original untouched and writes every export as a new file. Microsoft Project's own .mpp files do not open, so save those as XML or MPX first. Unlike Microsoft Project, it runs on a Mac.

Beyond the dates, it covers:

- resources, roles, rates and resource leveling;
- baselines, expenses and earned value;
- a comparison of two updates that shows what moved the finish date;
- printed reports and PDF output;
- an MCP server, so an AI agent can propose changes that a person approves.

Projects live in a database file on your Mac, and no account is needed. A team can share projects through an optional server. The developer says the app sends no telemetry.

The project is young, with its first public code from November 2026. It publishes a list of cases where its results can still differ from what other planning software calculates, mostly in unusual calendar and resource setups. Compare the dates before you rely on them for a contract.

The Mac build runs on Apple silicon only. It is neither signed with a developer certificate nor notarized, so macOS refuses the first launch. You allow it under System Settings > Privacy & Security with Open Anyway.
