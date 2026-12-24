---
name: "Condution"
summary: "Open-source task dashboard for checklists, due and start dates, tags and shareable workspaces, built on Electron."
category: "Productivity"
tags:
  - tasks
  - todo
  - cross-platform
alternativeTo:
  - todoist
repository: "https://github.com/Shabang-Systems/Condution"
website: "https://www.condution.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/Shabang-Systems/Condution/blob/beta-v1.2.0/LICENSE"
download: "https://github.com/Shabang-Systems/Condution/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No commit since September 2023 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/Shabang-Systems/Condution"
  - "https://github.com/Shabang-Systems/Condution/blob/beta-v1.2.0/LICENSE"
  - "https://github.com/Shabang-Systems/Condution/releases"
  - "https://www.condution.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Shabang-Systems/Condution/beta-v1.2.0/electron/resources/icon.png"
    credit: "Shabang Systems"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Organize checklists and project tasks with start times, due times, and weighted tags in Condution, an Electron desktop app that also ships on iOS and Android. You can group tasks into sequential or parallel projects, hide blocked steps until earlier ones finish, and repeat tasks on a schedule.

Filters narrow lists by tag, project, and due date, and you can sort tasks by defer date while hiding unavailable ones. Assign numeric weights to tags so project progress bars reflect how demanding tasks feel. Customizable global keybinds, a command palette, and a quickswitcher let you move around without a mouse. You can also change themes in Settings.

To collaborate, share a workspace link from the upcoming view. Anyone can work in a shared workspace without creating an account. Compared with Todoist, Condution is open source under the GPL-3.0 license.

Building from source requires Node 12 or later, git submodules, Yarn, the Ionic CLI, and a Firebase configuration file in `src/backend/secrets.json`. The README notes that the production build command is not written yet. The project was last pushed in September 2023 and has seen no new releases since July 2023. The app is free, with optional Patreon donations.
