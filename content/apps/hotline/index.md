---
name: "Hotline"
summary: "Connects to classic Hotline servers for chat, private messages, threaded news, message boards, and file sharing."
category: "Internet"
tags:
  - chat
  - messaging
  - native
  - retro
repository: "https://github.com/mierau/hotline"
website: "https://github.com/mierau/hotline"
license: "MIT"
licenseUrl: "https://github.com/mierau/hotline/blob/main/LICENSE.md"
download: "https://github.com/mierau/hotline/releases"
macos: "26"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mierau/hotline"
  - "https://github.com/mierau/hotline/blob/main/LICENSE.md"
  - "https://github.com/mierau/hotline/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/mierau/hotline/main/Hotline/Assets.xcassets/App%20Icon.appiconset/Icon_1024px.png"
    credit: "Dustin Mierau"
    license: "MIT; upstream app icon, trademarks retained"
---

Connect to existing Hotline servers and trackers to join communities built around the classic 1997 Mac protocol.

You can chat, exchange private messages, read threaded news, post to message boards, and browse or transfer files. The app is a client only, so hosting your own server requires separate software such as Mobius.

- Sends slash commands in chat and private chat, including `/me`, `/msg`, `/away`, `/topic`, `/kick`, and `/ban`, plus user-list banning.
- Displays animated GIFs, Giphy, Tenor, Imgur, AVIF, and JPEG XL previews inline, with hover-only GIF playback available in Settings.
- Lists files in column view with folder counts and multi-file summaries, and offers copy or save actions in picture preview menus.
- Manages encrypted server certificates in Settings under Privacy, letting you view a certificate or forget multiple servers at once.

Hotline requires macOS 26 (Tahoe) or later, as the project targets the two latest major macOS releases. Downloads are currently beta releases, and iOS and iPadOS apps are still in progress. Image previews load only from registered domains over secure connections, never from IP addresses or local names like localhost except the connected server. Unreachable previews retry when your network comes back.
