---
name: "Libre Calculator"
summary: "Opens everyday calculators for money, health, cooking, building and science, each showing the steps behind its answer."
category: "Education"
tags:
  - calculator
  - learning
  - offline
  - cross-platform
repository: "https://github.com/tonyzedginidze/librecalculator"
website: "https://librecalculator.com"
license: "MIT"
licenseUrl: "https://github.com/tonyzedginidze/librecalculator/blob/main/LICENSE"
download: "https://librecalculator.com/download/"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tonyzedginidze/librecalculator"
  - "https://github.com/tonyzedginidze/librecalculator/blob/main/LICENSE"
  - "https://github.com/tonyzedginidze/librecalculator/releases/tag/v0.1.0"
  - "https://librecalculator.com/download/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tonyzedginidze/librecalculator/releases/download/v0.1.0/Libre.Calculator_0.1.0_universal.dmg
    credit: Libre Calculator contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Libre Calculator holds a library of single-purpose calculators, and you open one by name. Press ⌘⇧C in any app, type a few letters such as "mortgage" or "BMI", and that calculator opens in a window of its own. Each answer comes with the steps that produced it, worked through with your own numbers, plus a diagram and a short lesson on the formula.

Calculators come in packs. Core is always on and covers percentages, fractions, unit conversion, area, volume, compound interest, loan payments and tip splitting. You switch on the rest when you need them:

- Construction, for concrete slabs, paint, flooring, roof area and tiles.
- Cooking, for recipe scaling, cups to grams and baker's percentages.
- Finance, for mortgages, savings, salary to hourly and margin.
- Health, for BMI, daily energy, macros and water intake.
- Date and time, education, geometry, physics and statistics.

Arithmetic runs on 50-digit decimals and is rounded only for display. Packs you have turned on are cached, so they keep working offline. The same calculators also run on the project's website.

Version 0.1.0 is the first release. It is a Tauri app with a Universal build for Apple silicon and Intel, and it needs macOS 11 or later. The build is ad-hoc signed and not notarized, so macOS asks you to approve it in Privacy & Security on first launch. Windows and Linux builds are on the same download page.
