---
name: "Station"
summary: "Electron desktop app that puts web apps and services into tabs inside one window."
category: "Productivity"
tags:
  - browser
  - workspaces
  - cross-platform
repository: "https://github.com/getstation/desktop-app"
website: "https://github.com/getstation/desktop-app"
license: "Apache-2.0"
licenseUrl: "https://github.com/getstation/desktop-app/blob/main/LICENSE"
download: "https://github.com/getstation/desktop-app/releases"
arch: apple-silicon
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/getstation/desktop-app"
  - "https://github.com/getstation/desktop-app/blob/main/LICENSE"
  - "https://github.com/getstation/desktop-app/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/getstation/desktop-app/releases/download/v4.0.0-b1/Station.zip
    credit: Station contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Station gathers your web apps and chat services as tabs in one window. A setting lets you always open links in your default browser, and recent updates fix Google Drive, Google Keep, and Google Calendar.

- Inactive tabs are checked on a timer and closed after a wait period you can adjust with environment variables.
- Update checks run unless you set `STATION_NO_CHECK_FOR_UPDATE` when running from source.
- Chrome DevTools open with Cmd+Alt+I or F12, and React, Apollo Client, and Redux DevTools are available for inspection.
- Development builds store local data in an SQLite database at `~/Library/Application Support/Station Dev/db/station.db`.
- Setting `STATION_DISABLE_ECX` skips loading Chrome extension support.

The latest release ships an `arm64` Mac build, with CI signing on the release branch. Building from source needs Node.js 18 or later and Yarn 1.19 or later, with no extra macOS dependencies listed. The repository documentation is written for developers, and the app is Apache-2.0 licensed.
