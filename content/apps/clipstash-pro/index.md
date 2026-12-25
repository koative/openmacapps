---
name: ClipStash Pro
summary: Clipboard history in the menu bar that can export just the clips you tick to one Markdown file.
category: Productivity
tags:
  - clipboard-manager
  - clipboard
  - markdown
  - research
  - menu-bar
alternativeTo:
  - paste
repository: https://github.com/kiku-jw/ClipStash
website: https://kikuai.dev/apps/clipstash/
license: AGPL-3.0
licenseUrl: https://github.com/kiku-jw/ClipStash/blob/main/LICENSE
download: https://apps.apple.com/us/app/clipstash-pro/id6756281955
freeDownload: true
macos: '14'
featured: false
added: '2026-12-25'
verified: '2026-12-25'
sources:
  - https://github.com/kiku-jw/ClipStash
  - https://github.com/kiku-jw/ClipStash/blob/main/README.md
  - https://github.com/kiku-jw/ClipStash/blob/main/LICENSE
  - https://github.com/kiku-jw/ClipStash/blob/main/PRIVACY.md
  - https://github.com/kiku-jw/ClipStash/blob/7d3aa8d565a7ce38f24b8d33af2b43e6cc4fcc1c/ClipStash/UI/SettingsView.swift
  - https://apps.apple.com/us/app/clipstash-pro/id6756281955
assets:
  - path: ./assets/icon.png
    source: https://github.com/kiku-jw/ClipStash/blob/main/assets/icon.png
    credit: KikuAI Lab
    license: AGPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Copy a few quotes and links while you read, then open ClipStash Pro from the menu bar and tick the ones worth keeping. It writes them to a Markdown file in a folder you choose, with the time and source app above each clip. Settings has broader exports too: today's clips, pinned ones or those from selected apps, as Markdown or plain text, with copied images saved alongside if you want them.

The history can be searched and filtered by type or by app. Return puts a clip back on the clipboard as plain text, and you paste it yourself. It keeps 500 items by default and up to 2,000, and pinned clips are never removed automatically.

Settings shows a switch for a global shortcut, Shift-Command-V, but nothing in the published source acts on it. Expect to open the history by clicking the icon.

Paste syncs its history between your devices. ClipStash Pro has no sync and no account, and its sandbox gives it no network access. The history on disk is not encrypted. Copies that password managers mark as concealed are skipped, and you can exclude whole apps, but a password copied from an app that does not mark it will be saved.

The Mac App Store version is free and needs macOS 14 or later. The ZIP on GitHub is an old build from 2025 that is not notarized, and the developer recommends the App Store instead.
