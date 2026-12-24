---
name: "Portside"
summary: "Lists running dev servers and containers by git repository and worktree from the menu bar, with one-click stop."
category: "Developer tools"
tags:
  - menu-bar
  - developer-tools
  - ports
  - git
repository: "https://github.com/brentc22/portside"
website: "https://github.com/brentc22/portside"
license: "MIT"
licenseUrl: "https://github.com/brentc22/portside/blob/main/LICENSE"
download: "https://github.com/brentc22/portside/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/brentc22/portside"
  - "https://github.com/brentc22/portside/blob/main/LICENSE"
  - "https://github.com/brentc22/portside/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/brentc22/portside/main/Resources/Portside.icns"
    credit: "Brent Ceulemans"
    license: "MIT; upstream app icon, trademarks retained"
---

When several local dev servers pile up on different ports, Portside groups them in the menu bar by repository and linked git worktree. Each row shows the port, the git branch, uptime, and the underlying tool such as Vite, Next, or Wrangler. You can open localhost, copy the URL, stop with SIGTERM, force quit with SIGKILL, or stop an entire worktree at once. It also jumps to the checkout in your installed editor or terminal, including VS Code, Cursor, Xcode, Ghostty, and iTerm.

Portside is not notarized yet, so macOS blocks the first launch until you right-click the app and choose Open or remove the quarantine attribute. It also reads only your own processes, and it requires macOS 14 or later on Apple silicon or Intel.

Docker and OrbStack containers appear by name. Containers from a Compose or Supabase project inside a git checkout sit under that repository, while other containers get their own section. Stopping or killing a container runs docker stop or docker kill. Unrelated listeners such as AirPlay and Spotify stay separate under Other listeners.

Its only network request is a daily check of GitHub for updates, which you can disable in the menu. Before swapping in a new copy, Portside checks the bundle identifier, version, and code signature. It asks for no extra permissions or dependencies.
