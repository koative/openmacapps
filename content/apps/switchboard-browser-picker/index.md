---
name: "Switchboard"
summary: "Sends each link you click to the right browser, Chrome or Brave profile, or private window, by rule or by picking."
category: "Internet"
tags:
  - browser
  - links
  - profiles
  - menu-bar
  - privacy
repository: "https://github.com/justadityaraj/switchboard-browser-picker"
website: "https://adityarajsingh.com/switchboard/"
license: "MIT"
licenseUrl: "https://github.com/justadityaraj/switchboard-browser-picker/blob/main/LICENSE"
download: "https://github.com/justadityaraj/switchboard-browser-picker/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/justadityaraj/switchboard-browser-picker"
  - "https://github.com/justadityaraj/switchboard-browser-picker/blob/main/LICENSE"
  - "https://github.com/justadityaraj/switchboard-browser-picker/releases/tag/v0.2.2"
  - "https://adityarajsingh.com/switchboard/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/justadityaraj/switchboard-browser-picker/blob/main/Resources/AppIcon.icns
    credit: Aditya Raj Singh
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Switchboard takes over as your default browser and decides where each link opens. When you click a link in Slack, Mail, Notes or any other app, it follows your rules or, with no rule, shows a small picker next to the pointer. Press a number from 1 to 9 or click a row to choose.

Chrome, Brave, Edge, Vivaldi, Opera and Chromium profiles each get their own row, so a work link can open in your work profile and everything else in your personal one.

- Rules match a site, a URL pattern or the app the link came from.
- Holding Command while you pick remembers that browser for the site.
- Holding Option opens the link in a private window, and a rule can make that the default for a site; this works with the Chromium and Firefox families.
- Link cleanup removes tracking parameters such as `utm_source` and `fbclid` and unwraps Outlook SafeLinks and redirect links from Google, Facebook, LinkedIn, Slack and YouTube before rules run.

Settings live in one local JSON file, and link cleanup happens on your Mac without online lookups. After installing, click Make Default in the settings window and confirm the macOS prompt.

The disk image is a Universal build for Apple silicon and Intel that needs macOS 14 or later, and it is notarized. A formula in the developer's Homebrew tap builds the app from source instead.
