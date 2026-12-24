---
name: "Gantry"
summary: "A Mac app for managing Docker containers, images and Compose stacks locally and on remote hosts over SSH."
category: "Developer tools"
tags:
  - docker
  - ssh
  - monitoring
  - developer-utilities
repository: https://github.com/getgantry/gantry
website: https://getgantry.github.io/
license: "MIT"
licenseUrl: https://github.com/getgantry/gantry/blob/main/LICENSE
download: https://github.com/getgantry/gantry/releases
macos: "26"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/getgantry/gantry
  - https://github.com/getgantry/gantry/blob/main/LICENSE
  - https://github.com/getgantry/gantry/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/getgantry/gantry/main/App/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Gantry contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

When you run Docker on your Mac or across SSH servers, Gantry puts containers, images, and Compose stacks in one window. It auto-discovers Docker Desktop, OrbStack, Colima, and local daemon sockets, and manages Apple's `container` runtime alongside them. A fleet dashboard tracks host health, and a menu bar panel gives quick access to running containers.

Stream live logs with regex search and level filters, view resource charts, and open exec shells, plus debug shells on Docker hosts. Move files between Finder and containers by drag and drop, edit Compose YAML inline, and pull private images through `~/.docker/config.json` credentials.

- Connects over SSH using `~/.ssh/config`, ProxyJump, and key or password auth, keeping secrets in the macOS Keychain.
- Forwards remote ports locally or shares a port over a Cloudflare Tunnel using `cloudflared`.
- Bundles an MCP server and App Intents for AI agents, Shortcuts, Siri, and scripts.
- Sends macOS alerts on crashes, out-of-memory exits, and failed health checks.

Gantry needs macOS 26 or later. It is ad-hoc signed and not notarized, so clear quarantine with `xattr -dr com.apple.quarantine /Applications/Gantry.app` or use right-click Open on first launch. Gatekeeper blocks Sparkle's updater, so update with Homebrew. Headless MCP SSH calls only use hosts whose keys you already trusted.
