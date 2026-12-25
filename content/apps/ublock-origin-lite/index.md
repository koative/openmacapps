---
name: uBlock Origin Lite
summary: Blocks ads and trackers in Safari with uBlock Origin's filter lists, and lets you set how strict it is on each site.
category: Privacy & security
tags:
  - privacy
  - extensions
  - content-blocking
  - safari
repository: https://github.com/uBlockOrigin/uBOL-home
website: https://github.com/uBlockOrigin/uBOL-home
license: GPL-3.0-or-later
licenseUrl: https://github.com/uBlockOrigin/uBOL-home/blob/main/LICENSE
download: https://apps.apple.com/app/ublock-origin-lite/id6745342698
freeDownload: true
macos: '14'
arch: both
featured: false
added: '2026-12-25'
verified: '2026-12-25'
sources:
  - https://github.com/uBlockOrigin/uBOL-home
  - https://github.com/uBlockOrigin/uBOL-home/blob/main/README.md
  - https://github.com/uBlockOrigin/uBOL-home/blob/main/LICENSE
  - https://github.com/uBlockOrigin/uBOL-home/wiki/Frequently-asked-questions-(FAQ)
  - https://github.com/uBlockOrigin/uBOL-home/wiki/Quick-guide
  - https://github.com/uBlockOrigin/uBOL-home/wiki/Privacy-policy
  - https://apps.apple.com/app/ublock-origin-lite/id6745342698
assets:
  - path: ./assets/icon.png
    source: https://github.com/uBlockOrigin/uBOL-home/blob/main/chromium/img/icon_512.png
    credit: Raymond Hill
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Turn the extension on in Safari's settings and ads and trackers disappear from the pages you open. It starts with the default lists of uBlock Origin, EasyList, EasyPrivacy and Peter Lowe's server list, and you can switch on more in its options.

A slider in the toolbar panel sets how much is filtered on the current site, from nothing through basic and optimal to complete. Complete also hides leftover page elements by general rules, which the other modes leave alone. Move the slider all the way to the left when a site breaks.

Two tools in the same panel deal with what the lists miss. One removes an element until you reload the page. The other writes a filter that keeps it hidden on every visit.

Safari does the blocking itself from rules the extension hands over, so nothing has to run in the background while you browse. That design is also the limit. The built-in lists update only with a new version of the app, and some of uBlock Origin's filters cannot be expressed as such rules. The developer says it is less effective than the full uBlock Origin on sites that fight ad blockers, and advises against running a second blocker next to it.

According to its privacy policy, uBlock Origin Lite collects no data and contacts a server only for filter lists you subscribe to yourself. AdGuard Mini, another open-source blocker for Safari, sells some of its features separately.

The Mac version comes from the App Store and needs macOS 14 or later. It runs on Apple silicon and Intel, and the same project has versions for Chrome, Edge and Firefox.
