---
name: momo
summary: A companion game where you talk with an AI character and decide what she remembers.
category: Games
tags:
  - ai-companion
  - chat
  - visual-novel
  - desktop-pet
  - source-available
repository: https://github.com/Momoyeyu/momo
website: https://momoyeyu.github.io/momo/en/
license: LicenseRef-momo-Personal-Use-1.0
licenseUrl: https://github.com/Momoyeyu/momo/blob/master/LICENSE.md
download: https://github.com/Momoyeyu/momo/releases/latest
freeDownload: true
sourceAvailability: source-available
licenseNotes: 'The momo Personal Use License 1.0 lets individuals play, build and privately change the game for noncommercial use. Commercial use, and sharing the original, a changed version or its artwork with others, need written permission, even when it is free.'
macos: '14'
arch: apple-silicon
notarized: false
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/Momoyeyu/momo
  - https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/README.md
  - https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/docs/usage/en/getting-started.md
  - https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/docs/usage/en/data.md
  - https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/docs/usage/en/game-observation.md
  - https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/docs/usage/en/tts.md
  - https://github.com/Momoyeyu/momo/blob/master/LICENSE.md
  - https://github.com/Momoyeyu/momo/releases/tag/v0.4.1
  - https://momoyeyu.github.io/momo/en/
assets:
  - path: ./assets/icon.png
    source: https://github.com/Momoyeyu/momo/blob/65af28fc5c8a7a1382580c3888ef6e722ab0c833/app/desktop/assets/icon.icns
    credit: Momoyeyu
    license: LicenseRef-momo-Personal-Use-1.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tell momo about a plan, and she may bring it up next time. She is the only character in this game, which is about talking, spending time together and keeping memories. You type or speak, and her portrait reacts while she answers. Menus and dialogue come in English, Japanese and Simplified Chinese.

You can see what she remembers in a notebook. Edit a detail she got wrong, pin what matters, or delete it. The history keeps the exact words, and a backup moves everything to another computer. She can also sit in a corner of the desktop while you work.

Setup takes some effort, because the game comes without an AI model. You enter the address of an OpenAI-compatible service that supports tool calls. A server on your own Mac works. An online provider sees what you write and may charge for it. Speech recognition runs on the Mac, but hearing her voice needs a separate speech service.

On a Mac she can do more if you allow it:

- look at a shared window, such as Minecraft, and send pictures of it to your model
- operate controls in other apps or the browser
- use tools from servers you connect

Each of these has its own permission, and you can skip them all and only chat.

The code is public, but this is not an open-source license. Personal play and private changes are allowed; selling or sharing copies is not. The Mac version needs macOS 14 or later on Apple silicon. It is not notarized, so macOS blocks the first launch.
