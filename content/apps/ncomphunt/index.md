---
name: "nCompHunt"
summary: "Tracks programming contests, CTFs, hackathons, and design competitions on macOS, with optional Apple Calendar sync."
category: "Productivity"
tags:
  - competitions
  - calendar
  - menu-bar
  - notifications
repository: "https://github.com/nhannht/ncomphunt"
website: "https://ncomphunt.nhannht.me"
license: "MIT"
licenseUrl: "https://github.com/nhannht/ncomphunt/blob/master/LICENSE"
download: "https://github.com/nhannht/ncomphunt/releases"
macos: "26"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nhannht/ncomphunt"
  - "https://github.com/nhannht/ncomphunt/blob/master/LICENSE"
  - "https://github.com/nhannht/ncomphunt/releases"
  - "https://ncomphunt.nhannht.me"
  - "https://apps.apple.com/app/id6791654003"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/nhannht/ncomphunt/master/App/Sources/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "Nguyen Huu Thien Nhan"
    license: "MIT; upstream app icon, trademarks retained"
---

Check upcoming coding contests, AI challenges, CTFs, hackathons, and design competitions without bouncing between sites. The app gathers events from public sources into one window covering Vietnam and worldwide listings, deduplicates by link, and filters by category or region.

- A menu bar extra keeps upcoming deadlines and live countdowns one click away.
- Optional sync mirrors deadlines into a dedicated Apple Calendar and updates event dates when organizers move them.
- Optional background notifications alert you to new contests, and the daily summary waits until you return to your Mac.
- Small and medium widgets show upcoming contests with live countdowns on the desktop or in Notification Center.
- Optional YouTrack integration files a task per competition using a bearer token stored in the Keychain.

There is no account. Keyless sources including CTFtime, Devpost, Codeforces, MLContests, ybox.vn, and Contest Watchers work right away, and the index stays in local storage on your Mac. Optional sources (clist.by, Brave Search, Google Programmable Search) need free API keys stored in the macOS Keychain.

The app requires macOS 26 or later and is sandboxed in every build. The Mac App Store build is free and updates automatically; the Homebrew and direct download builds are signed and notarized, so macOS asks once to confirm opening them. Sentence search requires Apple Intelligence.
