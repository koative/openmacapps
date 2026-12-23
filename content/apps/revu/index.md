---
name: "Revu"
summary: "Local-first spaced-repetition app for macOS with FSRS scheduling, decks, exams and Anki import."
category: "Education"
tags:
  - spaced-repetition
  - flashcards
  - learning
alternativeTo:
  - quizlet
repository: "https://github.com/JuliusBrussee/revu-swift"
website: "https://github.com/JuliusBrussee/revu-swift"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/JuliusBrussee/revu-swift/blob/main/LICENSE"
download: "https://github.com/JuliusBrussee/revu-swift/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/JuliusBrussee/revu-swift"
  - "https://github.com/JuliusBrussee/revu-swift/blob/main/LICENSE"
  - "https://github.com/JuliusBrussee/revu-swift/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/JuliusBrussee/revu-swift/releases/download/release/Revu-1.0.dmg"
    credit: "Revu contributors"
    license: "GPL-3.0-only; upstream app icon, trademarks retained"
---

Revu is a study app for macOS that schedules reviews with the FSRS algorithm. You organise cards into decks, folders, exams and study guides, import Anki packages, CSV, Markdown or JSON, and keep the data in a local SQLite database with no account. The README calls this the standalone open-source edition; the commercial product at revu.cards adds sync and AI features. Quizlet keeps its sets online under an account, while Revu's cards live in a file on your Mac.

The README says macOS 14 or later, but the app bundle in the release DMG declares a minimum of macOS 26.0, so check before installing. The build is universal (Apple silicon and Intel) and is not signed or notarized, so the first launch needs the right-click Open step described in the README. The name and logo are trademarks that the GPL does not license.
