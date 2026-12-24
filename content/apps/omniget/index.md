---
name: "OmniGet"
summary: "Downloads video, audio, courses and torrents from pasted links, and gives AI agents tools on your Mac over MCP."
category: "Internet"
tags:
  - downloads
  - download-manager
  - youtube
  - yt-dlp
  - mcp
  - cross-platform
alternativeTo:
  - 4k-video-downloader
repository: https://github.com/tonhowtf/omniget
website: https://getomniget.com/
license: "GPL-3.0"
licenseUrl: https://github.com/tonhowtf/omniget/blob/main/LICENSE
download: https://github.com/tonhowtf/omniget/releases/latest
macos: "10.15"
arch: both
notarized: true
freeDownload: true
homebrew: tonhowtf/tap/omniget
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/tonhowtf/omniget
  - https://github.com/tonhowtf/omniget/blob/main/LICENSE
  - https://github.com/tonhowtf/omniget/releases/tag/v1.0.4
  - https://getomniget.com/
  - https://getomniget.com/docs/install
screenshots:
  - src: ./assets/screenshot.webp
    alt: "OmniGet showing its Canvas view, with two terminal panels and a plan note connected on a dark grid."
    source: "https://github.com/tonhowtf/omniget/blob/76b910e024bdcee96ce987e195bda162161314db/assets/readme/canvas.webp"
    credit: "OmniGet contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tonhowtf/omniget/releases/download/v1.0.4/omniget_1.0.4_aarch64.dmg
    credit: OmniGet contributors
    license: GPL-3.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/tonhowtf/omniget/blob/76b910e024bdcee96ce987e195bda162161314db/assets/readme/canvas.webp"
    credit: "OmniGet contributors"
    license: "GPL-3.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Paste a link into OmniGet, pick a quality, and the video, song, playlist or torrent is saved to your Mac. The engines behind it, yt-dlp and FFmpeg among them, are installed from inside the app, so no terminal is involved.

- Courses you bought on Hotmart, Udemy or Kiwify download in order with your own login. Lessons protected by DRM are skipped.
- Clips, subtitles, audio-only files and long lists of links go through the same queue.
- A Tools page adds a file converter, screen capture, dictation, PDF tools and more.

The other half of the app is a local MCP server. Claude Code, Codex, Cursor and similar agents can connect to it to read pages, convert files or queue downloads. If you sign in to X, Instagram, Reddit, WhatsApp or Telegram inside OmniGet, an agent can also read, post and send messages through those accounts.

You allow each new agent once in the app. After that, the setting that asks before every action is off by default, so turn it on if an agent should not write in your name. Downloads started by an agent work on macOS only for now.

4K Video Downloader Plus stays with video and audio sites. OmniGet adds courses, torrents and the agent tools, and has many more screens as a result.

Downloading needs no account, key or paid plan. Separate disk images cover Apple silicon and Intel on macOS 10.15 or later, and version 1.0.4 is notarized. There are Windows and Linux versions as well.
