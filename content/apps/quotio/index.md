---
name: "Quotio"
summary: "Tracks AI coding quotas, manages provider accounts, and runs a local CLIProxyAPI proxy from the menu bar."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - model-providers
  - proxy
  - menu-bar
repository: https://github.com/nguyenphutrong/quotio
website: https://www.quotio.dev
license: "MIT"
licenseUrl: https://github.com/nguyenphutrong/quotio/blob/master/LICENSE
download: https://github.com/nguyenphutrong/quotio/releases
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/nguyenphutrong/quotio
  - https://github.com/nguyenphutrong/quotio/blob/master/LICENSE
  - https://github.com/nguyenphutrong/quotio/releases
  - https://www.quotio.dev
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/nguyenphutrong/quotio/master/apps/macos/Quotio/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Trong Nguyen"
    license: "MIT; upstream project asset, trademarks retained"
---

When you juggle several AI coding subscriptions, Quotio gathers your remaining quotas and reset windows in one menu bar readout and desktop window. It tracks services including Anthropic Claude, OpenAI Codex, Gemini, Vertex AI, GitHub Copilot, Qwen, Kiro, and Antigravity, with smart auto-failover for supported tools.

The app also runs and monitors a local CLIProxyAPI instance so your coding tools talk to a proxy on your Mac instead of separate endpoints.

- Add provider accounts with OAuth, API key, CLI, or native credential sources, keeping secrets out of project files.
- Detect and configure Claude Code, Codex CLI, Amp, OpenCode, and Factory Droid for the local proxy without overwriting existing user settings.
- Use the standalone Rust CLI for text or JSON reports, saved accounts, and an optional loopback REST API on Apple Silicon, Intel, or Linux x64. Install it through Homebrew or npm with no Rust toolchain needed.
- Pair the optional iPhone companion from source over HTTPS on a LAN or private VPN using a read-only device credential; physical-device and TestFlight checks are still pending.

Quotio for macOS requires macOS 14 or later, includes automatic updates, and ships signed with Developer ID and notarized by Apple. You can also install the macOS app through Homebrew. Provider availability and sign-in methods vary between the desktop app and the CLI. Quotio does not send your credentials through a hosted Quotio service.
