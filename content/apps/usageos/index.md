---
name: "UsageOS"
summary: "Records which apps, windows and sites you use and draws each day as a 24-hour dial, with everything stored on the Mac."
category: "Productivity"
tags:
  - "time-tracking"
  - "privacy"
  - "local-first"
  - "statistics"
  - "monitoring"
alternativeTo:
  - "rescuetime"
  - "manictime"
repository: "https://github.com/f-gozie/usage-os"
website: "https://usageos.app"
license: "MIT"
licenseUrl: "https://github.com/f-gozie/usage-os/blob/main/LICENSE"
download: "https://github.com/f-gozie/usage-os/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: true
homebrew: "f-gozie/tap/usageos"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/f-gozie/usage-os"
  - "https://usageos.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/f-gozie/usage-os/releases/download/v0.1.9/UsageOS-0.1.9-universal.dmg
    credit: Favour Agozie
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

UsageOS runs in the background, notes which app and window is in front, and turns the record into a picture of your day. Each day becomes a 24-hour dial with stretches colored by the kind of work. There is also a week view, a timeline, a calendar, and in December and January a set of rings for the whole year.

Time can be read in two ways. One groups it by category, such as work, browsing or entertainment. The other groups it by project, recognized from the repository you have open, so an hour spread over an editor, a terminal and a browser counts as one thing.

A daily recap sums it up in a few sentences. On macOS 26 Apple's on-device model writes it, and older systems get a plainer version.

RescueTime reports through an online account and can block distracting sites. UsageOS has neither: the history is a single SQLite file on your Mac that you can export or delete. The developer says nothing is sent anywhere.

Two permissions add detail, and both are optional:

- Accessibility lets it read window titles.
- Automation lets it read the address of the open tab in Chrome, Brave, Edge, Arc, Vivaldi and Opera.

Safari and Firefox are recorded as time only, without sites. Private windows are never stored with a title or address, and any app can be left out or have its titles hidden. Screen recording is not used.

The notarized universal build needs macOS 13 or later. Automatic update checks are off until you enable them.
