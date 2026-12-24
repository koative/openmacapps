---
name: "VibeProxy"
summary: "A menu bar proxy that lets AI coding tools use the Claude, ChatGPT, Gemini and other subscriptions you already pay for."
category: "AI"
tags:
  - menu-bar
  - proxy
  - coding-agents
  - model-providers
repository: https://github.com/automazeio/vibeproxy
website: https://github.com/automazeio/vibeproxy
license: "MIT"
licenseUrl: https://github.com/automazeio/vibeproxy/blob/main/LICENSE
download: https://github.com/automazeio/vibeproxy/releases
macos: "13"
arch: both
freeDownload: true
homebrew: "vibeproxy"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/automazeio/vibeproxy
  - https://github.com/automazeio/vibeproxy/blob/main/LICENSE
  - https://github.com/automazeio/vibeproxy/releases
  - https://formulae.brew.sh/cask/vibeproxy
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/automazeio/vibeproxy/main/src/Sources/Resources/AppIcon.icns
    credit: "Automaze, Ltd."
    license: "MIT repository asset; VibeProxy name and logo retained by Automaze"
---

Point coding tools like Factory Droids, Amp CLI, or Codex at a local HTTP endpoint so they spend your existing AI subscriptions instead of separate API keys. VibeProxy runs a CLIProxyAPI server from your menu bar, bundled inside the app, and binds it to localhost on port 8317 by default.

- Connects to Claude Code, ChatGPT Codex, Gemini, Kimi, Qwen, and Antigravity through browser OAuth, or Z.AI GLM with an API key.
- Imports existing Claude Code setup tokens with owner-only file permissions, without email sign-in or automatic token refresh.
- Rotates multiple accounts per provider in round-robin order and fails over when one hits a rate limit.
- Switches providers on or off live, and merges custom overrides from ~/.cli-proxy-api/config.yaml without a restart.
- Routes Claude traffic through Vercel AI Gateway as an alternative to direct OAuth token usage.

Port 8317 is bound to 127.0.0.1 only by default; if you enable LAN access in Settings, use this Mac's LAN IP instead. The app keeps credentials and generated config files in ~/.cli-proxy-api/. For Codex, a simple base_url override keeps Quick Chat and Computer history working, while an explicit provider block makes them fail or become unavailable. This is reported and still under investigation.

VibeProxy checks for updates daily through Sparkle and installs them automatically. It runs on macOS 13 or later, and the release builds are signed and notarized with SHA-256 checksums. Both Apple silicon and Intel downloads are offered, though the Intel build is untested.
