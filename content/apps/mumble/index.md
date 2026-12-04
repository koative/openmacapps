---
name: "Mumble"
summary: "Connects to voice chat servers laid out as a tree of channels, with low latency, positional game audio and push-to-talk."
category: "Internet"
tags:
  - voice-chat
  - chat
  - gaming
  - self-hosted
  - cross-platform
alternativeTo:
  - discord
repository: "https://github.com/mumble-voip/mumble"
website: "https://www.mumble.info"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/mumble-voip/mumble/blob/master/LICENSE"
download: "https://www.mumble.info/downloads/"
macos: "10.9"
arch: intel
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/mumble-voip/mumble"
  - "https://github.com/mumble-voip/mumble/blob/master/LICENSE"
  - "https://www.mumble.info/"
  - "https://www.mumble.info/downloads/"
  - "https://github.com/mumble-voip/mumble/releases/tag/v1.5.901"
  - "https://github.com/mumble-voip/mumble/releases/tag/v1.6.0-alpha2"
  - "https://www.mumble.info/blog/mumble-1.5.915/"
  - "https://github.com/mumble-voip/mumble/issues/2560"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mumble-voip/mumble/blob/master/icons/mumble.icns
    credit: The Mumble Developers
    license: BSD-3-Clause; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mumble connects you to a voice server laid out as a tree of channels. You pick a server from the public list or type an address, then double-click a channel to move into it and talk with everyone inside.

- Audio is tuned for low latency, which matters when you talk while playing.
- Positional audio places other players' voices where their characters stand in supported games.
- An in-game overlay shows who is talking.
- Server owners set who may enter, speak or move people with access control lists, and traffic between client and server is always encrypted.

The server, called mumble-server and formerly murmur, is open source too, so a group can run its own. Discord hosts every server itself and keeps text channels with full history. In Mumble each channel has a chat, but the server keeps no history, so you only see messages sent while you are connected.

The current Mac download is version 1.5.901, an Intel build that asks for macOS 10.9 or later. It is not notarized, so macOS blocks the first launch until you allow it in Privacy & Security. The project has stopped making Mac builds of the 1.5 series. Its 1.6 release candidates include the first Apple silicon builds.
