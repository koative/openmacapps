---
name: "Helix"
summary: "Free, open-source app for organizing, analyzing and graphing scientific data on your Mac, without a subscription."
category: "Productivity"
tags:
  - local-first
  - privacy
  - data-analysis
  - science
  - statistics
repository: "https://github.com/mickaphd/Helix"
website: "https://www.helix-desktop.com"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/mickaphd/Helix/blob/main/LICENSE"
download: "https://github.com/mickaphd/Helix/releases"
macos: "13.3"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mickaphd/Helix"
  - "https://github.com/mickaphd/Helix/blob/main/LICENSE"
  - "https://github.com/mickaphd/Helix/releases"
  - "https://www.helix-desktop.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/mickaphd/Helix/main/src-tauri/icons/icon.icns"
    credit: "Helix contributors"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

You enter lab data in column, XY, grouped, survival, or contingency tables, or paste rows from Excel, and Helix updates every linked analysis and graph whenever a value changes. It also accepts mean, SD, and N directly without raw replicates. Statistics run through R via webR, and results start with plain-word summaries followed by effect sizes, 95% confidence intervals, and P values. You can build box, violin, volcano, heatmap, and multi-panel figures with Plotly.js, then export them as PDF, SVG, PNG, or 600 DPI TIFF.

If you build from source, you need Node.js 24 or later, Rust, and the Xcode Command Line Tools. The project is licensed under AGPL-3.0. In analysis, unestimable Cox and logistic regressions report the failure instead of showing extreme numbers. Graphs also flag survival codes other than 0 and 1, or negative slices, instead of drawing them wrong.

Separate macOS builds are available for Apple silicon (M1 and later) and Intel Macs. They are signed and notarized by Apple and update themselves. Helix works offline with no account and no tracking. Your projects are stored as documented plain JSON files, and the app includes a sample project under Help.
