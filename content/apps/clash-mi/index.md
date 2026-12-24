---
name: "Clash Mi"
summary: "A cross-platform proxy client built on the mihomo (Clash.Meta) core, with subscription import and a built-in web dashboard."
category: "Internet"
tags:
  - proxy
  - network
  - cross-platform
repository: https://github.com/KaringX/clashmi
website: https://clashmi.app
license: "GPL-3.0"
licenseUrl: https://github.com/KaringX/clashmi/blob/main/LICENSE
download: https://clashmi.app/download
macos: "13"
arch: both
homebrew: "clash-mi"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/KaringX/clashmi
  - https://github.com/KaringX/clashmi/blob/main/LICENSE
  - https://clashmi.app/guide/macos
  - https://github.com/KaringX/clashmi/releases
  - https://clashmi.app/download
  - https://github.com/KaringX/clashmi/releases/tag/v1.0.35.3002
  - https://github.com/KaringX/clashmi/blob/main/README.en.md
  - https://clashmi.app
  - https://formulae.brew.sh/cask/clash-mi
assets:
  - path: ./assets/icon.png
    source: https://github.com/KaringX/clashmi/blob/main/assets/images/app_icon_256.png
    credit: "KaringX"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Import a subscription link or a YAML configuration into Clash Mi, connect, and your traffic is routed by the rules that file defines. The work is done by the mihomo core, also known as Clash.Meta, which ships inside the app.

The zashboard web panel is bundled too, for those who would rather watch and control the core from a browser-style dashboard. The project's site offers a user manual covering configuration terms, inbound and outbound settings, routing rules and DNS. Most of that material is written in Chinese.

No proxy servers come with the app. You bring your own configuration or a subscription from a provider, and any charge for that service is set by the provider. The README carries paid promotions for several providers, which you can ignore.

The same Flutter app is published for iOS, Android, Windows and Linux. Two download tracks exist, stable and beta, and on GitHub the beta builds are marked as pre-releases.

On the Mac, version 1.0.35.3002 raised the minimum to macOS 13. The project's download page and macOS guide still say 12, so check this if you run Monterey. The disk image is universal, covering Apple silicon and Intel. According to the guide, you have to allow the app under Security & Privacy the first time you open it.
