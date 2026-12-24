---
name: "Hacker Menu"
summary: "Displays top Hacker News stories from Y Combinator in the macOS menu bar; last released in October 2015."
category: "Internet"
tags:
  - menu-bar
  - feeds
  - reading
repository: "https://github.com/owenthereal/hacker-menu"
website: "https://github.com/owenthereal/hacker-menu"
license: "MIT"
licenseUrl: "https://github.com/owenthereal/hacker-menu/blob/master/LICENSE"
download: "https://github.com/owenthereal/hacker-menu/releases/latest"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/owenthereal/hacker-menu"
  - "https://github.com/owenthereal/hacker-menu/blob/master/LICENSE"
  - "https://github.com/owenthereal/hacker-menu/releases"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/README.md"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/index.js"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/server/story_manager.js"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/model/story_type.js"
  - "https://github.com/owenthereal/hacker-menu/releases/tag/v1.1.5"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/owenthereal/hacker-menu/blob/master/images/Icon@1024.icns"
    credit: "Jingwen Owen Ou and Hacker Menu contributors"
    license: "MIT; upstream app icon, trademarks retained"
maintenance: "unmaintained"
maintenanceNote: "No release since October 2015 and no commit since December 2015, as of 6 November 2026."
---

Read the headlines of Hacker News from the menu bar. A click on the icon opens a window with three lists: top stories, Show HN and Ask HN. Click a story and it opens in your default browser.

Each list holds the first 20 stories and refreshes as the site changes. The app remembers which ones you have opened and marks them as read, and its icon changes when new stories arrive.

Age is the main problem. The last release, version 1.1.5, is from October 2015, and the app is unmaintained. It contains the Electron version of that time, with browser flaws that were never patched, and it loads content from the internet. Weigh that before you keep it running all day.

It is an Intel app for OS X 10.8 or later, signed with a Developer ID, and Apple silicon Macs run it through Rosetta 2.

Download it only from the GitHub releases page. The hackermenu.io address in the README now shows an unrelated site.
