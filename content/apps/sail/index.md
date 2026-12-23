---
name: "Sail"
summary: "Runs sing-box proxies on the Mac from subscriptions, with rules, live connections and latency tests."
category: "Internet"
tags:
  - proxy
  - network
  - vpn
  - routing
repository: "https://github.com/unreadcode/sail"
website: "https://github.com/unreadcode/sail"
license: "GPL-3.0"
licenseUrl: "https://github.com/unreadcode/sail/blob/main/LICENSE"
download: "https://github.com/unreadcode/sail/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/unreadcode/sail"
  - "https://github.com/unreadcode/sail/blob/main/LICENSE"
  - "https://github.com/unreadcode/sail/releases/tag/v1.1.28"
assets:
  - path: ./assets/icon.png
    source: https://github.com/unreadcode/sail/blob/main/Sail/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Sail contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sail connects the Mac to proxy servers through the sing-box engine and gives that engine a window. Add a subscription from your provider, pick a node and choose between two modes: the system proxy, which most apps respect, or a TUN interface that takes in all traffic.

- Rules decide which sites or apps go through the proxy and which connect directly. Lists by country and by site come with the app.
- A traffic view shows the open connections as they happen.
- Latency tests compare the nodes of a subscription before you pick one.
- The menu bar icon switches the connection and shows when an update is ready.

Sail supplies no servers. You need a subscription or your own proxy, and whoever runs that server can see where your traffic goes.

The download is ad-hoc signed and not notarized, so macOS refuses it at first. You can allow it in Privacy & Security or run the Terminal command from the project page. Later updates are downloaded by the app itself, which checks GitHub at launch and installs a new version when you click Update. Those copies carry no quarantine mark, so macOS does not check them again. TUN mode relies on a helper with higher rights.

Version 1.1.28 needs an Apple silicon Mac with macOS 14 or later. The main program also contains Intel code, but the bundled engine does not, and Intel is not supported. English and Simplified Chinese are available.
