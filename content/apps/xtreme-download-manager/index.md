---
name: "Xtreme Download Manager"
summary: "Multi-connection download manager that resumes interrupted transfers and saves HLS and DASH video from the browser."
category: "Internet"
tags:
  - downloads
  - download-manager
  - video
  - cross-platform
alternativeTo:
  - internet-download-manager
  - free-download-manager
repository: "https://github.com/subhra74/xdm"
website: "https://xtremedownloadmanager.com/"
license: "GPL-3.0"
licenseUrl: "https://github.com/subhra74/xdm/blob/master/LICENSE"
download: "https://github.com/subhra74/xdm/releases"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/subhra74/xdm"
  - "https://github.com/subhra74/xdm/blob/master/LICENSE"
  - "https://github.com/subhra74/xdm/releases"
  - "https://xtremedownloadmanager.com/"
  - "https://github.com/subhra74/xdm/blob/master/PRIVACY.md"
  - "https://github.com/subhra74/xdm/blob/master/README.md"
  - "https://www.internetdownloadmanager.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/subhra74/xdm/releases/download/v9.0.9/xdm-app-9.0.9-arm64.dmg
    credit: Xtreme Download Manager contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Xtreme Download Manager (XDM) takes a download from your browser, fetches it over several connections and picks it up again if the connection drops. Its extension for Chrome, Firefox and related browsers passes links and detected videos to the app.

- HLS and DASH streams are saved with your choice of quality and audio track, merged into MP4 without ffmpeg.
- Torrent files and magnet links are supported, with file selection and seeding limits.
- Queues and a scheduler start and stop transfers, and can shut the machine down afterwards.
- You can grab every file of one type from a page, or verify a finished file's checksum.
- A headless mode downloads from Terminal.

XDM does not download DRM-protected content. Version 9 is a rewrite that the project calls active development, so behaviour may change between releases.

Where Internet Download Manager is made for Windows, XDM runs on macOS and Linux as well. The Mac downloads are separate builds for Apple silicon and Intel. Finished files are quarantined like browser downloads, so Gatekeeper still checks them.

The privacy policy lists no accounts, analytics or crash reporting. Apart from your downloads, the app asks GitHub for the latest version number at startup. The extension talks to the app only on your own computer. Headers and cookies needed to resume a file are stored in the app's data folder.
