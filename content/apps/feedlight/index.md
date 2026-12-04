---
name: "Feedlight"
summary: "Reads RSS, Atom and YouTube feeds in a clean reader, with optional local AI key points and read-aloud through Mac voices."
category: "Internet"
tags:
  - rss
  - feeds
  - reading
  - local-ai
  - text-to-speech
  - youtube
alternativeTo: ["reeder", "feedly"]
repository: "https://github.com/Nishanshetty/feedlight"
website: "https://www.feedlight.app/"
license: "MIT"
licenseUrl: "https://github.com/Nishanshetty/feedlight/blob/main/LICENSE"
download: "https://github.com/Nishanshetty/feedlight/releases/latest"
macos: "13.3"
arch: both
notarized: true
freeDownload: true
homebrew: "nishanshetty/feedlight/feedlight"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Nishanshetty/feedlight"
  - "https://github.com/Nishanshetty/feedlight/blob/main/LICENSE"
  - "https://github.com/Nishanshetty/feedlight/releases/tag/v0.3.3"
  - "https://www.feedlight.app/"
  - "https://github.com/Nishanshetty/homebrew-feedlight/blob/main/Casks/feedlight.rb"
  - "https://reederapp.com/"
  - "https://feedly.com/news-reader"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Nishanshetty/feedlight/blob/main/src-tauri/icons/Square284x284Logo.png
    credit: Nishan Shetty
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Feedlight follows RSS and Atom feeds and shows new articles in a timeline of magazine cards or a compact list, grouped by day. Paste a site's address and it finds the feed. YouTube channels can be added by URL or handle. Folders, tags, a Saved list and a Today view keep things sorted, and full-text search opens with the slash key.

Articles open in a reader built on Mozilla Readability, with three fonts and adjustable size, width and spacing. It remembers where you stopped. Highlights and notes copy out as Markdown or sync into an Obsidian vault as notes. The Mac's built-in voices read articles aloud in their own language, highlighting each paragraph as it goes.

AI features are off by default. Turned on, they list an article's key points, answer questions about it, explain a selected passage and write a daily digest. They run on Ollama or another OpenAI-compatible local server, or on Gemini with your own key.

Feedly keeps your feeds in an online account, and Reeder syncs them across Apple devices. Feedlight stores everything in a database on one Mac without an account, and OPML import brings your subscriptions over. It refreshes hourly by default and needs macOS 13.3 or later on Apple silicon or Intel. Version 0.3.3 is notarized.
