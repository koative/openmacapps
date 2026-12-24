---
name: "PortRadar"
summary: "Menu bar view of listening localhost ports with process details and one-click stop or open for dev servers."
category: "Developer tools"
tags:
  - menu-bar
  - developer-utilities
  - network
  - monitoring
repository: "https://github.com/joeystdio/PortRadar"
website: "https://joeystdio.github.io/PortRadar/"
license: "MIT"
licenseUrl: "https://github.com/joeystdio/PortRadar/blob/main/LICENSE"
download: "https://github.com/joeystdio/PortRadar/releases"
macos: "14"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/joeystdio/PortRadar"
  - "https://github.com/joeystdio/PortRadar/blob/main/LICENSE"
  - "https://github.com/joeystdio/PortRadar/releases"
  - "https://joeystdio.github.io/PortRadar/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/joeystdio/PortRadar/main/assets/icon.png"
    credit: "Joey Stevense"
    license: "MIT; upstream app icon, trademarks retained"
---

If a stuck dev server triggers an `EADDRINUSE` error, PortRadar shows every listening TCP port from your menu bar so you can inspect or stop it. A counter badge tracks active dev servers, and Control-Command-P summons the menu from anywhere.

Each entry identifies its process ID, CPU usage, and RAM in megabytes. It also tags stacks such as Next.js, Vite, Node.js, Bun, FastAPI, Go, Rust, Docker, PostgreSQL, Redis, and Ollama.

- Pin common ports like `:3000`, `:5173`, `:8080`, `:5000`, `:5432`, or `:6379` to a watchlist bar with live status indicators.
- Open `http://localhost:PORT` directly in your browser or copy the URL to your clipboard in one click.
- End a process with `SIGTERM`, or force-stop it with `SIGKILL -9`.
- Install through Homebrew via the `joeystdio/tap` tap, or download the release archive.

The universal binary supports both Apple silicon and Intel Macs. Building from source requires macOS 14.0 or later, Swift 5.10 or later, and Xcode 15 or later. Because macOS Gatekeeper may warn on first launch, the README advises right-clicking the app and choosing Open, or clearing quarantine attributes with `xattr -cr /Applications/PortRadar.app`.
