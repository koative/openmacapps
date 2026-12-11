---
name: "Line by Line"
summary: "Shows a poem one line at a time while your Mac is idle, with stress marks, grammar labels and word definitions."
category: "Media"
tags:
  - screensaver
  - reading
  - desktop
repository: "https://github.com/cmccomb/line-by-line"
website: "https://github.com/cmccomb/line-by-line"
license: "MIT"
licenseUrl: "https://github.com/cmccomb/line-by-line/blob/main/LICENSE"
download: "https://github.com/cmccomb/line-by-line/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-08"
verified: "2026-12-08"
sources:
  - "https://github.com/cmccomb/line-by-line"
  - "https://github.com/cmccomb/line-by-line/blob/main/LICENSE"
  - "https://github.com/cmccomb/line-by-line/blob/main/THIRD_PARTY_NOTICES.md"
  - "https://github.com/cmccomb/line-by-line/blob/main/SAVER-README.md"
  - "https://github.com/cmccomb/line-by-line/releases/tag/v0.1.0"
  - "https://github.com/koative/openmacapps/issues/107"
screenshots:
  - src: "./assets/screenshot.png"
    alt: "Line by Line showing a Robert Louis Stevenson couplet, with stress marks above the words, part-of-speech labels below and a dictionary note for one word."
    source: "https://github.com/cmccomb/line-by-line/blob/main/docs/reading-still.png"
    credit: "Chris McComb"
assets:
  - path: "./assets/screenshot.png"
    source: "https://github.com/cmccomb/line-by-line/blob/main/docs/reading-still.png"
    credit: "Chris McComb"
    license: "MIT; upstream project documentation asset"
  - path: ./assets/icon.png
    source: https://github.com/cmccomb/line-by-line/blob/HEAD/assets/icon.png
    credit: Chris McComb
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Line by Line shows a poem one line at a time while your Mac sits idle. The current line glides into focus with stress marks above each word and grammar labels below, and a short definition or translation settles beside it. The lines before and after stay dimmed, with the title and poet in the upper right.

The saver comes with 99 poems. Keats and the Psalms make up the largest groups, next to Dickinson, Whitman, Tagore, Rumi and others. Bashō's haiku appear in Japanese with dots marking each mora and an English translation alongside. In Options you can:

- pick a colour palette and the reading pace
- choose particular poems or poets
- turn definitions, context notes, scansion and parts of speech on or off
- order poems by time and season, shuffle them or follow the library order

The bundled collection plays without a network connection, and Reduce Motion shows each reading at once. A Python generator in the repository builds a custom saver from your own poems, and only its optional PoetryDB and Wikipedia imports go online.

The code is MIT, but the poems and language data keep their own terms. PoetryDB texts are CC BY 4.0, Wikipedia context notes and the word-frequency list are CC BY-SA 4.0, and the CMUdict and Princeton WordNet extracts carry their own notices. None of this limits reading the poems on your Mac. If you pass the collection on or adapt it, the credits must stay, and CC BY-SA material keeps that license. The project also notes that public-domain status of the older translations varies by country.

Version 0.1.0 is a universal `.saver` bundle for Apple silicon and Intel Macs on macOS 13 or later. It is ad hoc signed and not notarized, so Gatekeeper may block it; installing from source with `make install` avoids that.
