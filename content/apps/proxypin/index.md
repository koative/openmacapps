---
name: "ProxyPin"
summary: "Captures, inspects and rewrites HTTP and HTTPS traffic from the Mac and from phones on the same network."
category: "Developer tools"
tags:
  - "proxy"
  - "http"
  - "network"
  - "debugging"
  - "cross-platform"
alternativeTo:
  - "charles-proxy"
  - "fiddler"
repository: "https://github.com/wanghongenpin/proxypin"
website: "https://github.com/wanghongenpin/proxypin"
license: "Apache-2.0"
licenseUrl: "https://github.com/wanghongenpin/proxypin/blob/main/LICENSE"
download: "https://github.com/wanghongenpin/proxypin/releases/latest"
freeDownload: true
macos: "12"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/wanghongenpin/proxypin"
  - "https://github.com/wanghongenpin/proxypin/releases/tag/v1.4.2"
  - "https://github.com/wanghongenpin/proxypin/blob/main/README.md"
  - "https://github.com/wanghongenpin/proxypin/blob/main/lib/network/util/crts.dart"
  - "https://github.com/wanghongenpin/proxypin/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/wanghongenpin/proxypin/blob/main/macos/Runner/Assets.xcassets/AppIcon.appiconset/icon-512.png", "credit": "ProxyPin contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Start ProxyPin and it lists the HTTP and HTTPS requests your Mac makes, with headers and bodies you can open and search. A phone joins by scanning a QR code, so you can watch a mobile app's traffic without typing proxy settings into its Wi-Fi panel.

- A domain filter limits capture to the hosts you care about and leaves other traffic alone.
- Rewrite rules redirect a request or replace parts of a message, and mapping answers from a local file or script.
- JavaScript scripts can change requests and responses as they pass.
- Blocking stops chosen URLs from reaching the server.
- History saves captured sessions, with HAR import and export.

Charles covers the same ground on the desktop. ProxyPin adds its own iOS and Android apps, which pair with the Mac and share its configuration.

One security point matters before you decrypt HTTPS. The app starts with a default root certificate that is identical for every user, and its private key is in the public repository. Anyone holding that key could impersonate sites to a Mac that trusts it. Choose "Generate new root certificate" first, then install and trust the new one, and remove it from Keychain Access when you finish.

Version 1.4.2 runs on Apple silicon and Intel Macs with macOS 12 or later. The build is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it in Privacy & Security. Versions for Windows, Linux, Android and iOS share the same code.
