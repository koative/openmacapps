---
name: "Papr"
summary: "A local-first RSS reader with tags and rules, full-text fetching and FreshRSS sync, plus a CLI that AI agents can use."
category: "Internet"
tags:
  - rss
  - feeds
  - reading
  - local-first
  - cross-platform
repository: https://github.com/l0ng-ai/papr
website: https://github.com/l0ng-ai/papr
license: "MIT"
licenseUrl: https://github.com/l0ng-ai/papr/blob/main/LICENSE
download: https://github.com/l0ng-ai/papr/releases/latest
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/l0ng-ai/papr
  - https://github.com/l0ng-ai/papr/blob/main/LICENSE
  - https://github.com/l0ng-ai/papr/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/l0ng-ai/papr/main/src-tauri/icons/icon.png
    credit: "l0ng-ai"
    license: "MIT; upstream project icon, trademarks retained"
---

Run `papr` in your terminal to inspect unread feeds, or open the desktop reader to browse them yourself. Papr pairs a macOS RSS app with an agent-facing command-line tool, and both read the same local database so changes stay in step.

The desktop app works offline with no account, offering English, Japanese, and Simplified Chinese interfaces. You can subscribe to feeds in folders, import or export OPML, and sort articles through All, Unread, Starred, and Read Later views. A Homebrew cask from its own tap and separate Apple silicon and Intel disk images are available, and macOS builds are Developer ID signed and notarized.

- Color-coded tags and rules automatically label incoming articles, while full-text fetching retrieves complete posts from summary-only feeds.
- A built-in audio player follows you from article to article, and FreshRSS sync keeps read state in step with a FreshRSS server.
- The `papr` CLI lets autonomous agents search, triage, manage rules, and sync with FreshRSS or Miniflux in TOON output.
- You can install the CLI through Homebrew, prebuilt archives, or `cargo build`, and optionally wire in the `papr-rss` skill or `papr setup` hook.

Feed data remains on your machine, though optional AI summaries, Q&A, and digests send requests using your own API key. If an earlier v0.16.0 build fails to launch, install v0.16.1 over it instead of deleting your database.
