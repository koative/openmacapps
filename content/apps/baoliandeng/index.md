---
name: "BaoLianDeng"
summary: "macOS proxy client for Clash and mihomo subscriptions, with per-app routing and a Rust proxy engine."
category: "Internet"
tags:
  - proxy
  - vpn
  - network
  - privacy
repository: "https://github.com/madeye/BaoLianDeng"
website: "https://madeye.github.io/BaoLianDeng/"
license: "MIT"
licenseUrl: "https://github.com/madeye/BaoLianDeng/blob/main/LICENSE"
download: "https://github.com/madeye/BaoLianDeng/releases"
macos: "14"
homebrew: "baoliandeng"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/madeye/BaoLianDeng"
  - "https://github.com/madeye/BaoLianDeng/blob/main/LICENSE"
  - "https://github.com/madeye/BaoLianDeng/releases"
  - "https://madeye.github.io/BaoLianDeng/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/madeye/BaoLianDeng/main/BaoLianDeng/Assets.xcassets/AppIcon.appiconset/AppIcon.png"
    credit: "Max Lv"
    license: "MIT; upstream app icon, trademarks retained"
---

When you already use Clash or mihomo proxy subscriptions, BaoLianDeng routes your Mac's traffic through them with Apple's transparent proxy framework. It intercepts socket flows directly through `NETransparentProxyProvider` rather than a traditional TUN interface, powered by the Rust-based meow-rs engine.

- Per-app routing lets you place individual apps on an allowlist to use the proxy or a blocklist to bypass it.
- Subscription tools add, refresh, and switch between Clash YAML and base64 subscriptions.
- Node browsing includes latency indicators, group switching, and rule, global, or direct routing modes.
- Traffic views show daily bar charts, session figures, and monthly summaries.
- Supported outbounds cover Shadowsocks with ech-tls-tunnel, Trojan, VLESS with vision, post-quantum encryption, and REALITY, VMess, Snell, Hysteria2, AnyTLS, and sing-mux.

Unlike upstream mihomo, BaoLianDeng does not support TUIC, WireGuard, SSH, or ShadowsocksR outbounds. Custom edits to `mixed-port`, `dns.listen`, and `external-controller` in `config.yaml` are ignored because each session picks free 127.0.0.1 ports at runtime.

GitHub distributes a `.pkg` installer, and the app is also on the Mac App Store. After setup, turn on the extension under System Settings > General > Login Items & Extensions > Network Extensions. Building from source requires macOS 14.0 or later, Xcode 15 or later, and Rust stable with both `aarch64-apple-darwin` and `x86_64-apple-darwin` targets.
