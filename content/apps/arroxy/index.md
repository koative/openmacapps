---
name: "Arroxy"
summary: "Downloads videos, playlists, audio and galleries from YouTube and other sites, with a built-in browser and a command line."
category: "Media"
tags:
  - video
  - downloads
  - youtube
  - yt-dlp
  - cross-platform
alternativeTo:
  - 4k-video-downloader
repository: https://github.com/Arroxy/Arroxy
website: https://arroxy.com/
license: "AGPL-3.0-or-later"
licenseUrl: https://github.com/Arroxy/Arroxy/blob/main/LICENSE
download: https://github.com/Arroxy/Arroxy/releases/latest
macos: "13"
arch: both
freeDownload: true
featured: false
added: '2026-10-29'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/Arroxy/Arroxy
  - https://github.com/Arroxy/Arroxy/blob/main/LICENSE
  - https://github.com/Arroxy/Arroxy/releases
  - https://arroxy.com/
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Arroxy browsing a video channel page in its built-in browser, with a Download button in the toolbar."
    source: "https://github.com/antonio-orionus/Arroxy/blob/698f1f084b164c1ec49488896ca68f10b4818fbf/docs/readme/explore-light.webp"
    credit: "Arroxy contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/antonio-orionus/Arroxy/main/build/icon.icns
    credit: "Arroxy contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/antonio-orionus/Arroxy/blob/698f1f084b164c1ec49488896ca68f10b4818fbf/docs/readme/explore-light.webp"
    credit: "Arroxy contributors"
    license: "AGPL-3.0-or-later (repository license); upstream README screenshot, trademarks retained"
---

Paste a link into Arroxy and it fetches the video, song, playlist or image gallery behind it. You can also open a site in its Explore tab, a built-in browser, and download the page you are on. The work is done by yt-dlp and gallery-dl, which the app sets up and keeps current.

- Profiles store your choice of quality, format and folder, and can be remembered per site.
- Download part of a video, split it into chapters, or keep only the sound or subtitles.
- Trim or convert a finished file from its menu.
- The queue pauses when you quit and carries on at the next start.
- An `arroxy` command and an MCP server run the same queue from Terminal or an AI agent.

Signing in to a site lets Arroxy fetch what your account can already see, such as private videos. The project warns that a site may limit or ban an account that downloads a lot, and suggests a spare one.

4K Video Downloader Plus limits what its free version can do. Arroxy has no paid tier and no usage limits.

Your downloads and sign-ins stay on the Mac. Anonymous usage reports go out once a day, including how downloads worked on each site. The app asks first only where the law requires it, and you can turn them off.

Version 1.0 changed the license from GPL-3.0 to AGPL-3.0 or later. The Mac app needs macOS 13 or later, with separate downloads for Apple silicon and Intel.
