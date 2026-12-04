---
name: "Wianu"
summary: "Keeps your streaming services in one window, with search across them, a Continue Watching list and a watchlist."
category: "Media"
tags:
  - streaming
  - video
  - browser
  - watchlist
repository: "https://github.com/timwehrle/wianu"
website: "https://wianu.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/timwehrle/wianu/blob/main/LICENSE"
download: "https://github.com/timwehrle/wianu/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/timwehrle/wianu"
  - "https://github.com/timwehrle/wianu/blob/main/LICENSE"
  - "https://github.com/timwehrle/wianu/releases/tag/v1.9.2"
  - "https://wianu.com/privacy-policy#app-analytics"
assets:
  - path: ./assets/icon.png
    source: https://github.com/timwehrle/wianu/blob/main/Assets/WianuIcon.png
    credit: Wianu contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Wianu gathers the streaming websites you pay for into one Mac window. Each service sits in the sidebar; you sign in once and watch in its embedded browser, so playback works the way it does on the service's own site. Add a site with its name and address, and optionally a search address so Wianu can search it too. It suggests one for services it knows.

Three lists sit on top of the services:

- Continue Watching collects what you have started on supported services. Press refresh to update it; the services keep track of progress across your devices.
- The watchlist holds movies you save with the bookmark button or add by hand.
- A Letterboxd export imports straight into the watchlist from its CSV file.

Your sites and lists are stored on the Mac, while movie and TV details come from Wianu's own server. Usage events go to a self-hosted Umami analytics server by default, and Settings → General turns them off.

Wianu does not get around subscriptions or regions. You need an account with each service, and what plays depends on the provider, your plan and where you are. The app needs macOS 26 or later, runs natively on Apple silicon and Intel, and version 1.9.2 is notarized.
