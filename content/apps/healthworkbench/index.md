---
name: "HealthWorkbench"
summary: "Collects Taiwanese health insurance records, Apple Health exports and CPAP data into one local archive."
category: "Utilities"
tags:
  - health
  - local-first
  - privacy
  - offline
  - data-visualization
  - cross-platform
repository: "https://github.com/notoriouslab/health-workbench"
website: "https://github.com/notoriouslab/health-workbench"
license: "MIT"
licenseUrl: "https://github.com/notoriouslab/health-workbench/blob/main/LICENSE"
download: "https://github.com/notoriouslab/health-workbench/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/notoriouslab/health-workbench"
  - "https://github.com/notoriouslab/health-workbench/blob/main/LICENSE"
  - "https://github.com/notoriouslab/health-workbench/releases/tag/v0.9.2"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/notoriouslab/health-workbench/releases/download/v0.9.2/HealthWorkbench_0.9.2_aarch64.dmg"
    credit: "notoriouslab"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Taiwan's My Health Bank shows only the last three years of visits and prescriptions. HealthWorkbench keeps them for longer. You download the JSON file from the insurance site every so often and drag it in, and each import adds to a database on your Mac while duplicates are skipped.

Two other sources go into the same record: the export from the iPhone Health app and the SD card of a ResMed breathing machine. The result is a dashboard with pages for visits, medication, lab results, measurements and sleep, plus a search across all of it. Medication is grouped by drug, so gaps and dose changes over the years are visible, with the official indication text for each one.

- Several family members can share one Mac, each with a separate record.
- A summary for a doctor's visit gathers current medication, recent readings and the last blood test on one page.
- Exports are single HTML or EPUB files that stay searchable without the app. They hold that person's full record in readable form.

The app gives no medical advice and does not interpret values. Only the ResMed S9 AutoSet has been tested among breathing machines, and other brands are not supported. Files from outside Taiwan's insurance system are limited to Apple Health and ResMed.

Records stay in a folder on your Mac, without an account. The one connection the app makes by itself is a version check at launch, and it asks before turning that on.

The interface and documentation are in Traditional Chinese. Version 0.9.2 is a notarized build for Apple silicon Macs with macOS 11 or later; there is no Intel version yet. Windows has its own installer.
