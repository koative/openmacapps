---
name: "NudgeLine"
summary: "Draws your calendar as a thin timeline on the screen edge, with meeting links and animated pets."
category: "Productivity"
tags:
  - "calendar"
  - "reminders"
  - "meetings"
  - "menu-bar"
  - "timeline"
repository: "https://github.com/rareram/NudgeLine"
website: "https://nudgeline.web.app/"
license: "MIT"
licenseUrl: "https://github.com/rareram/NudgeLine/blob/main/LICENSE"
download: "https://github.com/rareram/NudgeLine/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/rareram/NudgeLine"
  - "https://github.com/rareram/NudgeLine/releases/tag/v1.0.514"
  - "https://nudgeline.web.app/"
  - "https://github.com/rareram/NudgeLine/blob/main/README.md"
  - "https://github.com/rareram/homebrew-tap"
  - "https://github.com/rareram/NudgeLine/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/rareram/NudgeLine/blob/main/Resources/icon_1024.png", "credit": "NudgeLine contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

A strip between 1 and 10 pixels wide runs along the edge of your screen and stands for your day. Colored segments are events from Apple Calendar and Reminders, a marker shows the current time, and finished events fade.

Move the pointer onto a segment and a card shows the title, place and notes, with a button that joins the call. Meet, Zoom, Teams, FaceTime and seven other services are recognized. Clicks beside the strip pass through to the window below.

- Put the strip on the left, right or bottom edge, on one display or all of them.
- Get a speech bubble or a soft pulse 5 to 20 minutes before something starts.
- Open a small calendar to preview another day on the strip.
- Let one of five animals peek from the edge, or turn them off.
- Hide the strip during full-screen video and screen sharing.

NudgeLine reads the calendars already set up in macOS, so Google and Exchange events appear when you have added those accounts in System Settings. It sends no analytics.

Check the signature yourself before installing. The README says releases carry a Developer ID and Apple's notarization, but both the disk image and the ZIP of version 1.0.514 are ad-hoc signed and macOS rejects them. You have to choose Open Anyway in Privacy & Security. The developer's Homebrew cask removes the quarantine flag instead, so that check never happens. The build is universal and needs macOS 15 or later, plus access to Calendars and Reminders.
