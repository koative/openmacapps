---
name: "Stargazer Bar"
summary: "Tracks GitHub star counts, release download totals, and maintainer alerts for public and private repositories."
category: "Developer tools"
tags:
  - menu-bar
  - git
  - notifications
  - monitoring
repository: "https://github.com/jazzyalex/stargazer-bar"
website: "https://jazzyalex.github.io/stargazer-bar/"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/jazzyalex/stargazer-bar/blob/main/LICENSE"
download: "https://github.com/jazzyalex/stargazer-bar/releases/latest"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jazzyalex/stargazer-bar"
  - "https://github.com/jazzyalex/stargazer-bar/blob/main/LICENSE"
  - "https://github.com/jazzyalex/stargazer-bar/releases"
  - "https://jazzyalex.github.io/stargazer-bar/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jazzyalex/stargazer-bar/main/GHMenuStars/Assets.xcassets/AppIcon.appiconset/icon_512.png"
    credit: "Alex M"
    license: "BSD-3-Clause code license; icon terms not stated upstream; trademarks retained"
---

Open the menu bar app to check star trends and release download totals, plus failing builds on private repositories, without opening a browser tab. Public repositories work without a GitHub account. Private repositories need a read-only fine-grained token and focus on what needs attention: failing builds, new pull requests, and unanswered issues.

Its Stargazers window lists current accounts with public bios and tracks handles that disappeared between checks. Checks run at launch, manually, or on a 10-minute, hourly, or daily schedule. An incomplete check preserves the last valid snapshot instead of overwriting your history.

- Release download totals pull from GitHub's latest releases API page, covering up to 100 releases.
- Private repositories show a 30-day commit chart across branches plus CI status and unanswered issues.
- Per-repository sound alerts give each project a distinct cue when star counts change.
- Copy milestone text or a square share image when a repository crosses a rounded star or download mark.

The signed, notarized release targets Apple silicon Macs. GitHub restricts stargazer identity lists to repository admins and collaborators, and stargazer history keeps disappearances for up to 90 days in Application Support. Settings stay in UserDefaults, credentials in Keychain, and author profiles in memory. There is no backend and no telemetry; outbound traffic goes to GitHub and optional Sparkle update feeds.
