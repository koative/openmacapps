---
name: "schlonk-pad"
summary: "Wraps yt-dlp to download social media videos for dragging into chats, composers, or folders."
category: "Media"
tags:
  - video
  - downloads
  - download-manager
repository: "https://github.com/crux/schlonk-pad"
website: "https://github.com/crux/schlonk-pad"
license: "MIT"
licenseUrl: "https://github.com/crux/schlonk-pad/blob/main/LICENSE"
download: "https://github.com/crux/schlonk-pad/releases"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/crux/schlonk-pad"
  - "https://github.com/crux/schlonk-pad/blob/main/LICENSE"
  - "https://github.com/crux/schlonk-pad/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/crux/schlonk-pad/main/app/SchlonkPad/Assets.xcassets/AppIcon.appiconset/icon_512x512.png"
    credit: "Dirk Lüsebrink"
    license: "MIT; upstream app icon, trademarks retained"
---

Paste a post URL into schlonk-pad and press Enter, or drop a link onto the window, to save videos from Bluesky, X, TikTok, LinkedIn, and Facebook through yt-dlp. Once the download finishes, drag the thumbnail straight into a chat app, a browser composer, or any folder. Saved files go to ~/Downloads/schlonk-pad/.

The main trade-offs involve security and media handling. The App Sandbox is disabled, so schlonk-pad has full access to your file system and network. It also ships without ffmpeg, which means videos that need separate audio and video streams merged may download at lower quality or fail.

First-time manual launches trigger a Gatekeeper warning because the project deliberately skips Apple notarization. On macOS 15 or later, allow it under System Settings, Privacy & Security, Open Anyway. On macOS 14 and earlier, right-click the app in Finder and choose Open. Installing through the Homebrew cask (crux/tap/schlonk-pad) strips the quarantine attribute automatically, and a separate dev channel cask installs alongside the stable app.

The app runs on macOS 13 or later. Clicking a "Post to" button opens a site's compose page in your browser, where you still drag the video file in manually because web composers ignore media URL parameters.
