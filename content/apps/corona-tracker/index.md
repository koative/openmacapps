---
name: "Corona Tracker"
summary: "COVID-19 case tracker for macOS with a world map, comparison charts and search for countries and cities."
category: "Internet"
tags:
  - statistics
  - visualization
  - data-analysis
repository: "https://github.com/mhdhejazi/CoronaTracker"
website: "https://coronatracker.samabox.com/"
license: "GPL-3.0"
licenseUrl: "https://github.com/mhdhejazi/CoronaTracker/blob/master/LICENSE"
download: "https://github.com/mhdhejazi/CoronaTracker/releases/latest"
arch: intel
notarized: true
freeDownload: true
maintenance: unmaintained
maintenanceNote: "No release since August 2020 and no commit since October 2020, as checked on 2026-11-06."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mhdhejazi/CoronaTracker"
  - "https://github.com/mhdhejazi/CoronaTracker/blob/master/LICENSE"
  - "https://github.com/mhdhejazi/CoronaTracker/releases"
  - "https://github.com/mhdhejazi/CoronaTracker/releases/download/v1.7.2/CoronaTracker-macOS.zip"
  - "https://coronatracker.samabox.com/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/mhdhejazi/CoronaTracker/releases/download/v1.7.2/CoronaTracker-macOS.zip"
    credit: "Mhd Hejazi"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Zoom across a world map to check confirmed COVID-19 cases, recoveries, deaths, and percentages by country or city. Zooming out reduces clutter to countries, and zooming in shows city detail. A red color scale and larger circles reflect confirmed case counts.

Corona Tracker fetches updated figures automatically and runs on Intel Macs, distributed as a zip archive from GitHub releases. You can also build the macOS target yourself in Xcode by opening Corona.xcodeproj.

- Track spread with timeline, current state, top affected countries, daily new cases, and cases since the 100th case charts.
- Switch charts to a logarithmic scale.
- Search for specific countries or cities and share stats or charts as images.
- Check worldwide totals from a Today widget.

Data comes from Johns Hopkins University CSSE, the Robert Koch Institute, Austria's BMSGPK, and Bing COVID-19 Tracker, plus state-level data for Germany and Austria. The most recent release is v1.7.2 from August 2020, and the repository received its last push in March 2023. The build is notarized, so macOS opens it normally.
