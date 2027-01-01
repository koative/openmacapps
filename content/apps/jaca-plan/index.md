---
name: "JacaPlan"
summary: "Links parts orders and software sprints on a Gantt chart so you can see which delays move the handover date."
category: "Productivity"
tags: ["planning", "cross-platform"]
alternativeTo: ["microsoft-project"]
repository: "https://github.com/Ryan6338/JacaPlan"
website: "https://jacaplan.com/"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/Ryan6338/JacaPlan/blob/main/LICENSE-APACHE"
download: "https://github.com/Ryan6338/JacaPlan/releases/latest"
freeDownload: true
arch: both
notarized: false
featured: false
added: "2026-12-30"
verified: "2026-12-30"
sources:
  - https://github.com/Ryan6338/JacaPlan
  - https://github.com/Ryan6338/JacaPlan/blob/main/LICENSE-APACHE
  - https://github.com/Ryan6338/JacaPlan/blob/main/LICENSE-MIT
  - https://github.com/Ryan6338/JacaPlan/releases
  - https://github.com/Ryan6338/JacaPlan/blob/main/docs/desktop-releases.md
  - https://ryan6338.github.io/JacaPlan/files.html
  - https://ryan6338.github.io/JacaPlan/procurement.html
screenshots:
  - src: ./assets/tracking-gantt.webp
    alt: The Tracking Gantt view of JacaPlan with the Orchard rover project, shown in the Windows version.
    source: https://github.com/Ryan6338/JacaPlan/blob/e7a940d65d2fc9f3f6edc777eda1758832a949a0/docs/screenshots/orchard-rover-gantt.png
    credit: Ryan6338, Windows version
assets:
  - path: ./assets/tracking-gantt.webp
    source: https://github.com/Ryan6338/JacaPlan/blob/e7a940d65d2fc9f3f6edc777eda1758832a949a0/docs/screenshots/orchard-rover-gantt.png
    credit: Ryan6338
    license: MIT OR Apache-2.0
  - path: ./assets/icon.png
    source: https://github.com/Ryan6338/JacaPlan/blob/b319ade5211f2d32d6883fe072675ecebcbe4480/assets/jacaplan.png
    credit: Ryan6338
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a local plan in JacaPlan, save a baseline and drag the end of a task to see which later dates change. Thin bars mark the original dates.

Take the Orchard rover example. In the Procurement tab, the survey camera order links the task that releases it, design approval, to the software sprint that needs the camera. Change the lead time from 33 to 40 elapsed days. The sprint starts a week later. Handover moves by five calendar days.

Microsoft Project's desktop program is for Windows only, while JacaPlan also runs on a Mac and saves editable `.jplan` files there. If a colleague uses Project, ask them for a Schedule XML copy because direct MPP import requires Windows. XML leaves out some data, including saved risk results.

The free download comes in separate Intel and Apple silicon packages. The Mac app has an ad hoc signature and lacks Apple notarization. macOS may block installation. Keep a backup of your plans while the app is in alpha.
