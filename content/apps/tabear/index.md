---
name: "tabear"
summary: "Becomes your default browser and opens each link in the browser and profile you pick, by rule or from a picker."
category: "Internet"
tags:
  - browser
  - links
  - default-browser
  - menu-bar
  - cross-platform
repository: "https://github.com/rgdevment/LinkUnbound"
website: "https://www.tabear.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/rgdevment/LinkUnbound/blob/main/LICENSE"
download: "https://github.com/rgdevment/LinkUnbound/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "rgdevment/tap/tabear"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/rgdevment/LinkUnbound"
  - "https://github.com/rgdevment/LinkUnbound/blob/main/LICENSE"
  - "https://github.com/rgdevment/LinkUnbound/blob/main/COMMERCIAL.md"
  - "https://github.com/rgdevment/LinkUnbound/releases/tag/v2.16.1"
  - "https://www.tabear.app"
  - "https://github.com/rgdevment/homebrew-tap/blob/main/Casks/tabear.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/rgdevment/LinkUnbound/blob/main/app/src-tauri/icons/icon.icns
    credit: tabear contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

tabear sets itself as the default browser, so every link you click in Slack, Mail, a PDF or Terminal reaches it first. If a rule matches, the right browser opens straight away. If not, a small picker appears beside the pointer and you choose with a click or the keys 1 to 9.

Rules can cover an exact address, a host, a whole site or everything one app sends. An app rule wins over a site rule, so links from Teams can always open in a work browser. Local files such as PDFs get rules by file type. When a rule decides, a notice names it and offers Undo for six seconds.

- Installed browsers are found automatically, and every profile of a Chromium-based browser such as Chrome, Brave or Vivaldi becomes its own choice.
- Holding Shift in the picker opens a private window, and Escape puts the picker away.
- Microsoft SafeLinks are unwrapped before rules see them.
- Other apps can pass a link to a `linkunbound://` URL to run it through your rules.

The picker comes as a list or as a grid of tiles, in light or dark, in English or Spanish. The project was formerly called LinkUnbound, and its repository still uses that name.

The code is GPL-3.0, with a separate commercial license offered to organisations that cannot accept the GPL. Separate notarized disk images exist for Apple silicon and Intel, needing macOS 13 or later. The same app runs on Windows.
