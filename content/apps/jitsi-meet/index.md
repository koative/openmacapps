---
name: "Jitsi Meet"
summary: "The desktop app for Jitsi Meet video meetings, with screen sharing, remote control and support for any Jitsi server."
category: "Internet"
tags:
  - calls
  - meetings
  - video
  - encryption
  - self-hosted
  - cross-platform
alternativeTo:
  - zoom
  - google-meet
repository: https://github.com/jitsi/jitsi-meet-electron
website: https://jitsi.org/downloads/
license: "Apache-2.0"
licenseUrl: https://github.com/jitsi/jitsi-meet-electron/blob/master/LICENSE
download: https://github.com/jitsi/jitsi-meet-electron/releases
homebrew: "jitsi-meet"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/jitsi/jitsi-meet-electron
  - https://github.com/jitsi/jitsi-meet-electron/blob/master/LICENSE
  - https://github.com/jitsi/jitsi-meet-electron/releases
  - https://jitsi.org/downloads/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/jitsi/jitsi-meet-electron/master/resources/icon.png
    credit: "Jitsi contributors"
    license: "Apache-2.0; upstream project asset, Jitsi trademarks retained"
---

Join or host Jitsi Meet video calls in a dedicated Electron window instead of a browser tab. You can share your screen, grant remote control, and keep the call visible in an always-on-top window while working in other apps. End-to-end encryption is available as a beta feature.

The app connects to any Jitsi Meet deployment you configure. Deeplinks like `jitsi-meet://myroom` open a room on your configured server, while `jitsi-meet://jitsi.mycompany.com/myroom` targets a specific host directly. Unlike Zoom, the client is open source under the Apache 2.0 license and connects to any deployment you choose.

Built-in updates keep the app current automatically. On macOS, you can install it via Homebrew with `brew install --cask jitsi-meet` or grab the DMG from GitHub releases. Building from source requires Node.js 22. The README lists no known issues on macOS.
