---
name: "Folo"
summary: "A cross-platform feed reader for blogs, newsletters, podcasts and social feeds, with AI summaries."
category: "Internet"
tags:
  - rss
  - feeds
  - reading
  - cross-platform
alternativeTo:
  - reeder
  - feedly
repository: https://github.com/RSSNext/Folo
website: https://folo.is
license: "AGPL-3.0"
licenseUrl: https://github.com/RSSNext/Folo/blob/dev/LICENSE
download: https://folo.is/download
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "folo"
featured: false
added: '2026-10-17'
verified: '2026-11-08'
icon: ./assets/icon.png
sources:
  - https://github.com/RSSNext/Folo
  - https://github.com/RSSNext/Folo/blob/dev/LICENSE
  - https://folo.is/download
  - https://github.com/RSSNext/Folo/releases
  - https://raw.githubusercontent.com/RSSNext/Folo/dev/README.md
  - https://github.com/RSSNext/Folo/releases/tag/desktop/v1.17.0
  - https://reederapp.com/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/RSSNext/Folo/dev/apps/desktop/resources/icon.png
    credit: "RSSNext and Folo contributors"
    license: "AGPL-3.0; upstream project asset, trademarks retained"
---

Folo pulls blogs, news sites, newsletters, podcasts, videos and social posts into one timeline that you read on the Mac, the web or your phone. Subscriptions, read status and stars stay in sync across every place you use it.

- Any RSS, Atom or JSON feed works, and RSSHub routes cover sites that publish no feed. OPML import and export moves your list in or out.
- Newsletters can go to an inbox with its own email address.
- Articles, pictures, videos and podcasts get separate layouts, and text-to-speech can read an article aloud.
- Actions apply your own rules to new entries, for example to star, filter or summarise them.
- Items go out to Obsidian, Readwise, Instapaper, Zotero and several other services.

You can ask Folo AI about one article, a folder or everything you follow, get a digest of a busy timeline, or read a translation beside the original in English, Chinese, Japanese or French. The model is your choice, and your own API key works too. Scheduled tasks can send daily or weekly briefings to chat or email.

Reeder also gathers feeds, videos and social posts in one timeline, but it is an App Store app for iOS and macOS that syncs through iCloud. Folo adds Windows, Linux, Android and a browser version, plus the AI tools.

The desktop app comes as separate Apple silicon and Intel downloads, and the Mac App Store carries it too. The Apple silicon build from the 1.17.0 release requires macOS 13 and is notarized. The code is AGPL-3.0, except the bundled MingCute icons in `icons/mgc`, which may not be redistributed.
