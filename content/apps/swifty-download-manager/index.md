---
name: "Swifty Download Manager"
summary: "Manages resumable HTTP downloads with parallel connections, a history, and Safari and Chrome handoff."
category: "Internet"
tags:
  - download-manager
  - downloads
  - network
repository: "https://github.com/Kyle-Ye/SwiftyDownloadManager"
website: "https://apps.kyleye.top/sdm"
license: "FSL-1.1-MIT"
sourceAvailability: "source-available"
licenseNotes: "Swifty Download Manager uses the Functional Source License 1.1 with an MIT future license. You may use, study, change and redistribute the code for any permitted purpose, but not offer it as a competing commercial product or service. Each version becomes available under the MIT license two years after it is made available. The app name, icons and visual identity are excluded from the code license and remain reserved by the author."
licenseUrl: "https://github.com/Kyle-Ye/SwiftyDownloadManager/blob/main/LICENSE.md"
download: "https://github.com/Kyle-Ye/SwiftyDownloadManager/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Kyle-Ye/SwiftyDownloadManager"
  - "https://github.com/Kyle-Ye/SwiftyDownloadManager/blob/main/LICENSE.md"
  - "https://github.com/Kyle-Ye/SwiftyDownloadManager/blob/main/BRANDING.md"
  - "https://github.com/Kyle-Ye/SwiftyDownloadManager/releases"
  - "https://apps.kyleye.top/sdm"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Kyle-Ye/SwiftyDownloadManager/releases/download/0.6.0/SwiftyDownloadManager.app.zip
    credit: Swifty Download Manager contributors
    license: FSL-1.1-MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hand a direct HTTP or HTTPS link from Safari or Chrome to Swifty Download Manager when you want pause, resume, retry, and persistent recovery across restarts. It keeps live per-range progress, custom download destinations, and a multi-select history on macOS, iOS, and iPadOS. Removing a history entry clears partial data and diagnostics without deleting the finished file, which requires a separate confirmed action.

In Settings, pick between two download engines for new transfers. The libcurl engine runs adaptive multi-connection Range downloads with per-download bandwidth limits and Apple root certificates on macOS. The URLSession engine uses one connection and native background transfers with system trust.

A Safari extension ships inside the app, and you can bypass it by holding a modifier key while clicking. On macOS, a companion Chrome extension comes from the Chrome Web Store. The Chrome extension hands over direct archives and installers such as zip, bin, and dmg by default, with per-profile rules you can edit. The Safari extension uses Download with SDM from the link context menu.

Keep the app running for cookie-authenticated GET downloads from a browser, and resend them after a restart. POST downloads, custom Authorization headers, embedded video, and streaming requests are not supported. The app requires no account and includes no advertising, analytics, or telemetry. It uses the source-available FSL-1.1-MIT license, restricting competing commercial use until each version converts to MIT after two years. Releases are signed with a Developer ID and notarized.
