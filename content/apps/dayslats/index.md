---
name: "Dayslats"
summary: "Counts down the days to trips, deadlines and birthdays in a window and in desktop widgets."
category: "Productivity"
tags:
  - widgets
  - calendar
  - reminders
  - desktop
repository: "https://github.com/stefankommm/dayslats"
website: "https://github.com/stefankommm/dayslats"
license: "MIT"
licenseUrl: "https://github.com/stefankommm/dayslats/blob/main/LICENSE"
download: "https://github.com/stefankommm/dayslats/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/stefankommm/dayslats"
  - "https://github.com/stefankommm/dayslats/blob/main/LICENSE"
  - "https://github.com/stefankommm/dayslats/releases/tag/v1.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stefankommm/dayslats/releases/download/v1.2.0/Dayslats.dmg
    credit: Dayslats contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Add an event with a start and an end date, and Dayslats shows how many days are left and how much of the wait is behind you. Most of its use is on the desktop: small and medium widgets carry one countdown each, and a larger one lists them all.

Placing a widget takes a small detour. Every event you want on the desktop gets one of four numbered slots, and you then add the widget with the same number from the macOS widget gallery. A "Next up" widget needs no slot, because it always shows the event that ends soonest.

- Events can repeat every week, month or year, or every few days, and start over at midnight.
- A finished countdown counts the days since, until you delete it.
- Five card styles, nine colors and your own color set the look.
- Changes can be undone with Command-Z.

The widgets keep counting when the app is closed, and nothing sits in the menu bar. Events are stored in one JSON file on your Mac. The app has no account, network access or analytics.

Dayslats needs macOS 14 or later on Apple silicon. The download is ad-hoc signed and not notarized, and the README gives a Terminal command that clears the download mark before the first start. If the widgets do not show up in the gallery, the documented fix is to build the app from source, which takes about a minute with Apple's command line tools.
