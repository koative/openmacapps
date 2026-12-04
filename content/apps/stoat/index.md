---
name: "Stoat"
summary: "Opens Stoat chat servers with text and voice channels, plus direct messages and group chats, in a desktop window."
category: "Internet"
tags:
  - chat
  - messaging
  - voice-chat
  - self-hosted
  - cross-platform
alternativeTo:
  - discord
repository: "https://github.com/stoatchat/for-desktop"
website: "https://stoat.chat"
license: "AGPL-3.0"
licenseUrl: "https://github.com/stoatchat/for-desktop/blob/main/LICENSE"
download: "https://github.com/stoatchat/for-desktop/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/stoatchat/for-desktop"
  - "https://github.com/stoatchat/for-desktop/blob/main/LICENSE"
  - "https://github.com/stoatchat/for-desktop/releases/tag/v1.6.0"
  - "https://github.com/stoatchat/for-web"
  - "https://github.com/stoatchat/self-hosted"
  - "https://stoat.chat/"
  - "https://stoat.chat/download"
  - "https://en.wikipedia.org/wiki/Stoat_(software)"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stoatchat/assets/blob/main/desktop/hicolor/512x512.png
    credit: Revolt Platforms Ltd
    license: Upstream app icon from stoatchat/assets, which states no license; trademarks of Revolt Platforms Ltd retained
icon: ./assets/icon.png
---

Stoat opens chat servers divided into text channels and voice channels. You sign in with a Stoat account, accept an invite to a server, then read and post in its text channels or join a voice channel to talk. Direct messages and group chats sit next to your server list.

Until October 2025 the project was called Revolt. It changed its name after a trademark complaint, and existing accounts and servers carried over unchanged. The rename came with a rebuilt web client and a new voice system based on LiveKit.

Stoat for Desktop wraps that web client in Electron, so the Mac app and the browser version look the same. Version 1.6.0, from November 2026, is mostly bug fixes, among them unread badges that work again.

Discord keeps its whole platform closed. Stoat publishes the web client, the desktop app and a self-hosting kit under the AGPL, so a community can run its own instance instead of joining the stoat.chat service.

Separate zip archives are published for Apple silicon and Intel Macs, and both need macOS 13 or later. They are not notarized. On first launch macOS may say the app is damaged; the download page explains how to allow it from Privacy & Security.
