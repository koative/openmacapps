---
name: "App Downloader"
summary: "Searches the Homebrew Cask catalogue and opens each Mac app's original download link in your browser."
category: "Utilities"
tags: ["homebrew", "downloads", "search"]
repository: "https://github.com/yep/app-downloader"
website: "https://github.com/yep/app-downloader"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/yep/app-downloader/blob/master/LICENSE"
download: "https://github.com/yep/app-downloader/releases"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release or commit since March 2023."
sources: ["https://github.com/yep/app-downloader", "https://github.com/yep/app-downloader/blob/master/LICENSE", "https://raw.githubusercontent.com/yep/app-downloader/master/README.md", "https://github.com/yep/app-downloader/releases", "https://github.com/yep/app-downloader/releases/tag/v1.0.5", "https://github.com/yep/app-downloader/commits/master"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/yep/app-downloader/master/App%20Downloader/Assets.xcassets/AppIcon.appiconset/app-downloader-256.png", "credit": "Jahn Bertsch", "license": "GPL-3.0-or-later repository asset; trademarks retained"}]
screenshots: []
---

Type a Mac app's name into App Downloader to look it up in the Homebrew Cask catalog. Each result shows the original download URL. Clicking it starts the browser download.

Search uses the Homebrew Cask JSON feed instead of the GitHub API, and Homebrew Cask contributors maintain those links so you fetch each installer straight from its publisher.

A few items remain open on the project's to-do list. The settings window still needs a fix, downloaded files get no SHA-256 hash check, and Command-F search is not built yet. If you want to verify an installer's integrity, check its hash yourself after your browser saves it.

The app runs on macOS 10.13 or later, supports both Apple silicon and Intel Macs, and uses the GPL-3.0-or-later license. Its latest release shipped in March 2023. The repository had a push in January 2026 without a newer packaged build. Releases are signed with a Developer ID and notarized.
