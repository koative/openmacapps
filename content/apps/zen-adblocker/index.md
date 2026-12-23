---
name: "Zen"
summary: "Blocks ads and trackers in every app on the Mac by filtering web traffic through a local proxy."
category: "Privacy & security"
tags:
  - privacy
  - proxy
  - network
  - cross-platform
repository: "https://github.com/irbis-sh/zen-desktop"
website: "https://irbis.sh/zen/"
license: "MIT"
licenseUrl: "https://github.com/irbis-sh/zen-desktop/blob/master/LICENSE"
download: "https://github.com/irbis-sh/zen-desktop/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: irbis-zen
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/irbis-sh/zen-desktop"
  - "https://github.com/irbis-sh/zen-desktop/blob/master/LICENSE"
  - "https://github.com/irbis-sh/zen-desktop/releases/tag/v0.31.2"
  - "https://irbis.sh/zen/"
  - "https://github.com/irbis-sh/zen-desktop/blob/master/COPYING.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/irbis-sh/zen-desktop/blob/master/build/appicon.png
    credit: Zen contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Zen filters web requests for the whole Mac instead of one browser. Press start and it sets itself as the system proxy, checks each HTTP and HTTPS request against its filter lists, and drops the ones that load ads, trackers or known malware. That includes trackers built into desktop apps, which a browser extension never sees.

The window has a history of blocked requests. Click one to see which rule and which list stopped it, which helps when a page breaks. Many lists come with the app, and you can add your own by pasting the address of a hosts file or an EasyList-style filter.

To read encrypted traffic, Zen asks you on first run to install a root certificate. The certificate is generated on your Mac and does not leave it, but it does let Zen open every HTTPS connection that goes through the proxy. Remove it if you stop using the app. Software that ignores the system proxy settings is not filtered.

Zen is unrelated to Zen Browser, despite the name. It needs macOS 13 or later and comes as separate notarized downloads for Apple silicon and Intel. Versions for Windows and Linux exist as well. The project's own code is under the MIT license, while some bundled code and assets have other terms, listed in the repository's COPYING file.
