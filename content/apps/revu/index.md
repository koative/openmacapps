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
verified: "2026-12-24"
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

With Revu, you schedule flashcard reviews using the FSRS algorithm and organize decks, exams, and study guides inside one local workspace. Compared with Quizlet, Revu runs locally with no account or network dependency.

- FSRS scheduling adapts intervals to your memory rather than fixed timers.
- Decks, nested folders, courses, exams, study guides, and review history live together.
- Workload forecasting shows upcoming reviews, retention trajectory, and review velocity.
- Import Anki packages (.apkg, .colpkg, profiles), CSV/TSV, Markdown, or JSON, and export backups as Revu JSON with stable identifiers.
- Cards render Markdown and LaTeX inside a keyboard-driven interface with multiple-choice study sessions.

Revu needs macOS 14 or later; building from source requires Xcode 16 or later with no environment variables or backend setup. Because the release app is unsigned, right-click it and choose Open on first launch. Your database, imported media, and backups stay on disk in ~/Library/Application Support/revu/v1/.

This repository is the standalone open-source release under GPL-3.0-only. A separate commercial product at revu.cards adds sync and AI features. The Revu name and logo remain trademarks outside the GPL license.
