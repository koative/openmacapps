---
name: "DS ByteControl"
summary: "Shows the current internet speed in the menu bar and adds up the data used per day and month."
category: "Utilities"
tags:
  - menu-bar
  - network
  - monitoring
  - statistics
repository: "https://github.com/dstudiolabs/ds-bytecontrol"
website: "https://dstudio.com.ua/soft/ds-bytecontrol/"
license: "MIT"
licenseUrl: "https://github.com/dstudiolabs/ds-bytecontrol/blob/main/LICENSE"
download: "https://github.com/dstudiolabs/ds-bytecontrol/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
homebrew: dstudiolabs/tap/ds-bytecontrol
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/dstudiolabs/ds-bytecontrol"
  - "https://github.com/dstudiolabs/ds-bytecontrol/blob/main/LICENSE"
  - "https://github.com/dstudiolabs/ds-bytecontrol/releases/tag/v1.0.1"
  - "https://dstudio.com.ua/soft/ds-bytecontrol/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dstudiolabs/ds-bytecontrol/releases/download/v1.0.1/DS-ByteControl.dmg
    credit: DS ByteControl contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DS ByteControl puts the Mac's download and upload speed next to the clock and keeps a running total. Click it for a graph of the last minute, today's peak, and the amount used today and this month. Earlier months stay in a history that goes back up to three years.

It was made for people who run a Mac from a phone. The panel says how you are connected: a phone over USB, Wi-Fi or Bluetooth, ordinary Wi-Fi, or a cable. On a phone connection an orange line reminds you that the data counts against your plan.

The numbers cover the whole Mac, including system updates and iCloud. Traffic through a VPN is counted once instead of twice, and AirDrop is left out. There is no list of which app used how much.

- Show the speed at all times, only while something is transferring, or not at all with just the icon.
- Choose among 17 interface languages.
- Use a light or dark theme.

To get its figures, the app reads counters that macOS already keeps, once a second. It runs no speed tests and does not see which sites you open. Totals start when you install it, because the earlier traffic was never recorded by day.

DS ByteControl needs macOS 14 or later. The notarized app runs on Apple silicon and Intel, needs no account, and checks for new versions itself. A Windows version can be downloaded from the same page, but this repository holds only the source of the Mac app.
