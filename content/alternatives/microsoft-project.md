---
name: Microsoft Project
vendor: Microsoft
website: https://www.microsoft.com/en-us/microsoft-365/project/project-management-software
category: Productivity
summary: Project planning software for Windows with Gantt charts, task dependencies, critical path, resources and cost tracking.
sources:
  - https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description
  - https://support.microsoft.com/en-us/office/install-project-7059249b-d9fe-4d61-ab96-5c5bf435f281
  - https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558
  - https://github.com/ramos1053/MPP-Viewer-Mac
  - https://github.com/bardsoftware/ganttproject/releases
  - https://github.com/SamandSain/sam-scheduler
verified: '2027-01-02'
onMac: false
---

Project managers use Microsoft Project to schedule linked tasks on a Gantt chart, assign people and watch the critical path. The desktop program is for Windows PCs. Microsoft closed the separate Project Online service on September 30, 2026, and the desktop program continues.

Your choice on a Mac depends on whether you plan from scratch or receive `.mpp` files. GanttProject is the fuller planner: dependencies, milestones, baselines, resource and PERT charts, and exchange with Microsoft Project. Its newest Mac build is 3.3, since 3.4 came out without one. MPP Viewer opens `.mpp` files directly, shows Gantt, network, calendar and resource views, and lets you edit. It needs macOS 26 and ignores holidays when it schedules. SAM Scheduler is made for construction planning and both opens and saves `.mpp` files.

Going back the other way takes more care. MPP Viewer saves Project XML instead of `.mpp`, and its dates can drift from Microsoft's own schedule. SAM Scheduler lists cases where its results differ from other planning software. If your team passes live `.mpp` files around every day, have someone check the final version in Project on Windows.
