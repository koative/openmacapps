---
name: "Zephyr"
summary: "A Mihomo (Clash Meta) proxy client with subscriptions, rule modes, TUN mode and a rule-patching engine."
category: "Internet"
tags:
  - proxy
  - network
  - cross-platform
repository: https://github.com/Juwan-Hwang/Zephyr
website: https://zephyr.juwanh.com/
license: "MIT"
licenseUrl: https://github.com/Juwan-Hwang/Zephyr/blob/main/LICENSE
download: https://github.com/Juwan-Hwang/Zephyr/releases
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Juwan-Hwang/Zephyr
  - https://github.com/Juwan-Hwang/Zephyr/blob/main/LICENSE
  - https://github.com/Juwan-Hwang/Zephyr/blob/main/README_en.md
  - https://github.com/Juwan-Hwang/Zephyr/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Juwan-Hwang/Zephyr/main/apps/desktop/src-tauri/icons/icon.png
    credit: "Juwan Hwang"
    license: "MIT; upstream project icon, trademarks retained"
---

Import a proxy subscription by URL, file, or drag and drop, then route Mac traffic through Mihomo in rule, global, or direct mode. Zephyr manages multiple YAML configurations, toggles the macOS system proxy or TUN mode, and shows live connections and traffic history. Its Prism engine applies declarative rule patches, scores nodes for smart selection with separate failover, and runs scripts in a QuickJS sandbox without network, filesystem, or subprocess APIs.

The biggest limit is trust: the developer says the entire codebase is AI-generated and warns that its security, stability, and performance have not been fully verified. Weigh that before sending traffic through it. Release v2.6.4 only ships disk images for Apple silicon Macs. Full builds include the Mihomo core and GeoIP and GeoSite data; Lite builds omit them for setups that already have those files locally.

Plan for roughly 300 MB of memory. Unlock checks query AI and streaming services through the selected node without reading or saving accounts or cookies, and results stay in local memory. TUN mode injects DNS hijack rules, and an optional WebRTC toggle (off by default) routes UDP STUN ports 3478 and 19302 through your proxy group in rule mode with TUN enabled. Subscription metadata is encrypted with a key derived from hardware fingerprints.
