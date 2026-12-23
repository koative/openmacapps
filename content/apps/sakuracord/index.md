---
name: "SakuraCord"
summary: "Shows Discord servers, direct messages and voice calls in a Swift app instead of a web wrapper."
category: "Internet"
tags:
  - chat
  - messaging
  - voice-chat
  - native
repository: "https://github.com/SakuraCordApp/SakuraCord"
website: "https://sakuracord.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/SakuraCordApp/SakuraCord/blob/main/LICENSE"
download: "https://github.com/SakuraCordApp/SakuraCord/releases/latest"
freeDownload: true
macos: "27"
arch: apple-silicon
notarized: false
homebrew: "sakuracordapp/tap/sakuracord"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/SakuraCordApp/SakuraCord"
  - "https://github.com/SakuraCordApp/SakuraCord/blob/main/LICENSE"
  - "https://github.com/SakuraCordApp/SakuraCord/releases/tag/v0.1.7"
  - "https://github.com/SakuraCordApp/SakuraCord/blob/main/docs/protocol/SESSION.md"
  - "https://sakuracord.app"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/SakuraCordApp/SakuraCord/releases/download/v0.1.7/SakuraCord.v0.1.7.dmg"
    credit: "SakuraCord contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Sign in with your Discord account, by password or by scanning a QR code with the phone app, and SakuraCord shows your servers, channels and direct messages. The layout follows Discord closely, but the windows, menus, shortcuts and settings are ordinary Mac ones. Discord's own desktop app is a web page in an Electron shell; this one is written in Swift and SwiftUI.

Conversations support embeds, stickers, GIFs, uploads, custom emoji and slash commands. Voice channels and direct calls work too, with video and Discord's end-to-end encryption for calls. Some features depend on what Discord allows for an account.

There is a real risk to weigh first. Discord offers no supported way for other clients to use a normal account, and SakuraCord is not affiliated with it. A change on Discord's side can break the app, and you enter your account details in software Discord did not make.

The project is young, at version 0.1.7, and beta builds appear on the same release page between the regular ones. If you want to look around without an account, the source includes a local simulator with made-up servers that never contacts Discord. It needs Xcode 27 to build.

The download needs macOS 27 and an Apple silicon Mac. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
