---
name: "GanttProject"
summary: "A desktop project planner with Gantt and PERT charts, task dependencies, resources, baselines and MS Project import and export."
category: "Productivity"
tags:
  - project-management
  - planning
  - cross-platform
alternativeTo:
  - microsoft-project
repository: https://github.com/bardsoftware/ganttproject
website: https://www.ganttproject.biz
license: "GPL-3.0"
licenseUrl: https://github.com/bardsoftware/ganttproject/blob/master/LICENSE
download: https://github.com/bardsoftware/ganttproject/releases
arch: both
homebrew: "ganttproject"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/bardsoftware/ganttproject
  - https://github.com/bardsoftware/ganttproject/blob/master/LICENSE
  - https://github.com/bardsoftware/ganttproject/releases
  - https://www.ganttproject.biz/download
assets:
  - path: ./assets/icon.png
    source: https://github.com/bardsoftware/ganttproject/blob/master/build-cfg/ganttproject.icns
    credit: "BarD Software and GanttProject contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Plan a project schedule by organizing tasks into a hierarchy with dependencies, milestones, and saved baselines on a Gantt chart. You can generate a PERT chart from the schedule, check assignments on a resource load chart, and calculate task costs. Write custom filters with SQL expressions, display custom column values beside task bars, and follow web links directly from the task table. The app can also reopen your last project on startup.

Export schedules to PDF, HTML, and PNG and open the output straight from the export dialog. You can import several `.gan` files into one project at once, and GanttProject exchanges files with Microsoft Project and spreadsheet apps. It is open source under GPL-3.0. For shared work, GanttProject uses WebDAV or the commercial GanttProject Cloud service; sign-in supports pasting an access token manually if your browser cannot reach the app.

The latest release ships no macOS disk image or installer among its release files, though you can build and run the full app on macOS with Gradle using `gradle runapp` or `gradle distbin`. A known macOS issue places the main menu inside the app window instead of the system menu bar.
