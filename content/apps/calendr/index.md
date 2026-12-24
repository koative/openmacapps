---
name: 'Calendr'
summary: 'A menu bar calendar with upcoming events, natural-language event entry and extra time zones in the menu bar.'
category: 'Productivity'
tags:
  - calendar
  - menu-bar
alternativeTo:
  - fantastical
repository: https://github.com/pakerwreah/Calendr
website: https://github.com/pakerwreah/Calendr
license: 'MIT'
licenseUrl: https://github.com/pakerwreah/Calendr/blob/master/LICENSE
download: https://github.com/pakerwreah/Calendr/releases
freeDownload: true
homebrew: "calendr"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/pakerwreah/Calendr
  - https://github.com/pakerwreah/Calendr/blob/master/LICENSE
  - https://github.com/pakerwreah/Calendr/releases
  - https://github.com/pakerwreah/homebrew-calendr
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/pakerwreah/Calendr/master/Calendr/Assets/Images.xcassets/AppIcon.appiconset/1024.png
    credit: 'Carlos César Neves Enumo (pakerwreah)'
    license: 'MIT repository asset; project name and icon retained by the author'
---

Type a line like "Pickleball next Friday from 10 to 12 /sport" and Calendr fills in the date, time, duration, and calendar as you type. It highlights recognized text and removes it from the saved title.

The parser supports English and Czech automatically and can be turned off in Settings. Other localizations can opt into English parsing. It serves as an open-source, MIT-licensed alternative to Fantastical.

- Enter dates and durations with phrases like `tomorrow`, `in 3 days`, `at 2pm`, `for 30 minutes`, or `all day`.
- Type `/` plus part of a calendar name, such as `/sport`, to fuzzy-match it.
- Show extra time zones in the menu bar using `HH:mm | HH:mm@GMT+2 'LT'`.
- Jump to a date with `calendr://date/` links like `calendr://date/feb%2010%202025`.

The URL scheme relies on `NSDataDetector`, so it handles `today`, `yesterday`, and `tomorrow`, but not `next week` or `last month`. Numeric dates follow your locale order, and the first word is always kept as the title.
