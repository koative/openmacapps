---
name: "Brewy"
summary: "Browses, installs, upgrades, and cleans up Homebrew formulae, casks, taps, and services in a Mac window."
category: "Developer tools"
tags: ["homebrew", "package-manager", "menu-bar", "native"]
repository: "https://github.com/starhaven-io/Brewy"
website: "https://github.com/starhaven-io/Brewy"
license: "AGPL-3.0-only"
licenseUrl: "https://github.com/starhaven-io/Brewy/blob/main/LICENSE"
download: "https://github.com/starhaven-io/Brewy/releases/latest"
macos: "15"
arch: apple-silicon
homebrew: "brewy"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/starhaven-io/Brewy", "https://github.com/starhaven-io/Brewy/blob/main/LICENSE", "https://github.com/starhaven-io/Brewy/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starhaven-io/Brewy/blob/main/assets/BrewyIcon.png", "credit": "Patrick Linnane", "license": "AGPL-3.0-only; upstream project asset, trademarks retained"}]
---

Review your installed Homebrew packages, upgrade outdated ones, and inspect dependency trees from a Mac window instead of Terminal. Brewy lists formulae, casks, pinned items, and leaves, and it searches Homebrew so you can install, uninstall, reinstall, link, unlink, fetch, pin, or unpin packages. You can upgrade everything at once or pick specific items, group packages into custom collections, and check the menu bar for the outdated count.

Beyond packages, Brewy starts, stops, and restarts Homebrew services and checks taps for archived, moved, or unavailable GitHub repositories. It runs `brew doctor`, removes orphaned packages, and clears caches, showing dry-run previews before destructive maintenance actions. A history view lets you review past actions and retry failed commands when it is safe to do so. With the optional `mas` tool installed, it also lists Mac App Store apps. Brewy treats Brewfiles as code: it pins a file's SHA-256 digest after you review it, caps files at 1 MB, and sends those exact bytes over standard input.

It requires macOS 15 or later on an Apple silicon Mac plus an existing Homebrew installation, defaulting to `/opt/homebrew/bin/brew`. The app is intentionally not sandboxed because it runs your `brew` binary directly, and it updates itself through Sparkle. External links are limited to `http` and `https`.
