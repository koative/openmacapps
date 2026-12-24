---
name: "Anki Miner"
summary: "Builds Anki vocabulary cards from subtitled video, audio and books in more than thirty languages."
category: "Education"
tags:
  - flashcards
  - language-learning
  - vocabulary
repository: "https://github.com/0xzerolight/anki_miner"
website: "https://github.com/0xzerolight/anki_miner"
license: "GPL-3.0"
licenseUrl: "https://github.com/0xzerolight/anki_miner/blob/main/LICENSE"
download: "https://github.com/0xzerolight/anki_miner/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/0xzerolight/anki_miner"
  - "https://github.com/0xzerolight/anki_miner/blob/main/LICENSE"
  - "https://github.com/0xzerolight/anki_miner/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/0xzerolight/anki_miner/blob/main/anki_miner/gui/resources/icons/anki_miner.icns
    credit: Anki Miner contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Feed Anki Miner a subtitled video, an audiobook, a manga, or an EPUB novel to turn unfamiliar words into Anki cards. It splits the text, skips words you already know, and sends cards with screenshots, audio clips, and offline Yomitan dictionary definitions to Anki. You can filter by frequency rank, blacklist, regex, or sentence rules up to i+3. Before creating cards, inspect candidates in the Word Curator next to their scene, manga page, and dictionary entry. If a run goes wrong, delete its notes from the results dialog.

It also pulls YouTube, Bilibili, and other yt-dlp URLs, reads pasted text and web articles, and logs history in Analytics. Utilities cover local Whisper subtitles, subtitle retiming, dialogue-only audio condensing, mokuro manga OCR, and audiobook syncing. Card Backfill fills gaps on older notes, while volume leveling replaces existing audio clips with no undo.

You need Anki with the AnkiConnect add-on. Separate macOS builds cover Apple silicon and Intel, though the Intel build skips AVIF screenshots and silence removal for generated subtitles. The app is not notarized, so macOS blocks the first launch until you reopen it and pick Open Anyway in System Settings. Japanese, Indonesian, and Hebrew need no extra language engine, while other languages download theirs in the app. It uses the network to fetch URLs or articles, download language packs, or fetch optional audio from JapanesePod101, Google TTS, Microsoft Edge TTS, or Naver Papago.
