---
name: "OwnTalk"
summary: "Connects to Nextcloud Talk for chats and video calls, with several accounts and servers in one window."
category: "Internet"
tags:
  - chat
  - messaging
  - calls
  - self-hosted
  - screen-sharing
  - cross-platform
repository: "https://github.com/nks-hub/nks-nextcloud-talk"
website: "https://nks-hub.cz/reference/repo-nks-nextcloud-talk"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/nks-hub/nks-nextcloud-talk/blob/main/LICENSE"
download: "https://github.com/nks-hub/nks-nextcloud-talk/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/nks-hub/nks-nextcloud-talk"
  - "https://github.com/nks-hub/nks-nextcloud-talk/blob/main/LICENSE"
  - "https://github.com/nks-hub/nks-nextcloud-talk/releases/tag/v1.4.2%2B144"
  - "https://nks-hub.cz/reference/repo-nks-nextcloud-talk"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nks-hub/nks-nextcloud-talk/blob/main/apps/mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png
    credit: OwnTalk contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Enter the address of your Nextcloud server, approve the sign-in in the browser, and OwnTalk lists your Talk conversations. You can add accounts on other servers and use them side by side.

Chat covers what the Talk web page offers and a little more. Replies form threads, messages can be pinned, scheduled or sent silently, and a search result opens at the matching message. A long paste turns into a text attachment that you can check before sending. Attachments include photos, voice messages, locations, contacts and polls.

Audio and video calls include screen sharing. They work with Talk's built-in signaling as well as the separate high-performance backend that larger servers use.

Earlier messages stay readable without a connection. Whatever you write offline waits in an outbox and leaves once you are back.

Some things depend on the server:

- Talk 22 or later is required, which comes with Nextcloud 32.
- Shared chat backgrounds and sticker collections need the OwnTalk Extensions app installed by an administrator.
- On a Mac, notifications arrive only while OwnTalk is running.

OwnTalk is an independent project, separate from Nextcloud's own Talk apps. The interface is in English and Czech, with a light and a dark theme. Versions exist for Windows, Linux, Android and iOS too.

The Mac download is a zip with a universal app for Apple silicon and Intel. The app is named nextcloudtalk in Finder. It runs in the App Sandbox, checks GitHub for updates, needs macOS 11 or later and is notarized by Apple.
