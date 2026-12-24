---
name: "Robo 3T"
summary: "Shell-centric MongoDB desktop client with a tabbed embedded mongo shell; development stopped and the last release is from 2021."
category: "Developer tools"
tags:
  - database
  - database-client
  - mongodb
repository: "https://github.com/Studio3T/robomongo"
website: "https://github.com/Studio3T/robomongo"
license: "GPL-3.0"
licenseUrl: "https://github.com/Studio3T/robomongo/blob/master/LICENSE"
download: "https://github.com/Studio3T/robomongo/releases"
arch: intel
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "Studio 3T stopped development, and the last release, 1.4.4, is from 2021."
sources:
  - "https://github.com/Studio3T/robomongo"
  - "https://github.com/Studio3T/robomongo/blob/master/LICENSE"
  - "https://github.com/Studio3T/robomongo/releases"
  - "https://github.com/Studio3T/robomongo/releases/tag/v1.4.4"
  - "https://robomongo.org/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Studio3T/robomongo/blob/master/install/macosx/robomongo.icns
    credit: Robo 3T contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Robo 3T connects to a MongoDB server and gives you the mongo shell in tabs, next to a tree of databases and collections. You type shell commands and read the results in the same window, or click through documents in the interface. Version 1.4 embeds the MongoDB 4.2 shell.

The app was called Robomongo before. 3T Software Labs, the maker of Studio 3T, acquired it in 2017 and has since ended development. The final release, 1.4.4 from August 2021, added support for the standard MongoDB connection string format. Earlier 1.4 releases brought ECDSA and Ed25519 keys for SSH connections.

Its age sets the limits. The README lists MongoDB 3.6, 4.0 and 4.2 as supported servers, along with MongoDB Atlas. Anything newer falls outside what the project tested. On the Mac, the supported systems stop at macOS 11 Big Sur, and the only Mac build is for Intel processors.

The README points users to Studio 3T Free instead. That address now leads to Studio 3T Community Edition, which the site describes as free for non-commercial, personal use only. It is therefore not a free replacement if you use MongoDB at work.

The source remains on GitHub under GPL-3.0, and the old releases can still be downloaded there. Keep it for an older server you already know it handles.
