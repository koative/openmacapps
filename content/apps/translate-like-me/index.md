---
name: "Translate Like Me"
summary: "Dictates locally, rewrites drafts, and translates selected text in place using local models or your AI CLI."
category: "AI"
tags:
  - translation
  - menu-bar
  - keyboard-shortcuts
repository: https://github.com/wiltodelta/translate-like-me
website: https://translatelikeme.com
license: "Apache-2.0"
licenseUrl: https://github.com/wiltodelta/translate-like-me/blob/main/LICENSE
download: https://github.com/wiltodelta/translate-like-me/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/wiltodelta/translate-like-me
  - https://github.com/wiltodelta/translate-like-me/blob/main/LICENSE
  - https://github.com/wiltodelta/translate-like-me/releases
  - https://translatelikeme.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/wiltodelta/translate-like-me/main/Resources/appicon_1024.png
    credit: "wiltodelta and Translate Like Me contributors"
    license: "Apache-2.0 repository asset; trademarks retained"
---

Hold Right Option, speak a draft, and release to insert the text at your cursor. Translate Like Me handles dictation locally with automatic language detection, and lets you add custom vocabulary or spoken-to-written replacements. You can also select text to rewrite rough notes in place, or translate across up to three language pairs with an optional writing style.

Translation and rewriting run locally via MLX or through an optional signed-in CLI such as Claude Code, Codex, Grok Build, or Antigravity. New profiles pick Gemma 4 E2B on 8 to 16 GB Macs and Gemma 4 12B above 16 GB; the smaller model has more limits. Dictation uses Fluid Speech Pro, Whisper, or Qwen3-ASR offline.

The app requires macOS 15 or later on Apple silicon. First launch downloads and verifies two local models before you proceed, then asks for Microphone and Accessibility permissions. On the Mac App Store version, rewrite and translation use the Services menu, and cursor dictation needs the separate Translate Like Me Bridge app.

There are no ads, tracking, telemetry, or required accounts for local use. Temporary dictation audio is deleted after recognition or cancellation, and the clipboard is restored after insertion. Only optional cloud CLI engines send text off your Mac, under each provider's own terms.
