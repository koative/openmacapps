---
name: "Fluxer"
summary: "Joins communities with text and voice channels, direct messages and group chats, on the Fluxer service or a self-hosted server."
category: "Internet"
tags:
  - chat
  - messaging
  - voice-chat
  - screen-sharing
  - self-hosted
  - cross-platform
alternativeTo:
  - discord
repository: "https://github.com/fluxerapp/fluxer"
website: "https://fluxer.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/fluxerapp/fluxer/blob/main/LICENSE"
download: "https://fluxer.com/download"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/fluxerapp/fluxer"
  - "https://github.com/fluxerapp/fluxer/blob/main/LICENSE"
  - "https://github.com/fluxerapp/fluxer/blob/main/README.md"
  - "https://github.com/fluxerapp/fluxer/tree/main/fluxer_desktop"
  - "https://fluxer.com/"
  - "https://fluxer.com/download"
  - "https://docs.fluxer.com/operator/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/fluxerapp/fluxer/blob/main/fluxer_desktop/build_resources/icons-stable/1024x1024.png
    credit: Fluxer contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Fluxer puts you in communities split into text channels and voice channels, with direct messages and group chats beside them. You make an account, join a community from an invite, and click a voice channel to start talking to whoever is already there.

- Channel messages take Markdown, LaTeX maths and file attachments.
- Voice channels also carry camera video and screen sharing with sound, with noise suppression and echo cancellation.
- Roles decide what each member may do. Moderators can time out, kick or ban people, and an audit log records their changes.
- Each community holds up to 500 custom emoji and 500 stickers.

Discord runs every server on its own closed service. Fluxer keeps the server code in the same AGPL repository as the apps, so a group can host its own instance, and self-hosting needs no licence key. The hosted service at fluxer.com also sells an optional Plutonium subscription.

The Mac app is an Electron build of the web client, kept in the `fluxer_desktop` folder of the repository. One universal disk image covers Apple silicon and Intel Macs and needs macOS 13 or later. Version 2026.1129 is signed and notarized. You can also use Fluxer in a browser without installing anything.
