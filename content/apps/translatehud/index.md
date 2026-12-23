---
name: "TranslateHUD"
summary: "Translates selected text or a captured part of the screen in a floating panel, with your own model."
category: "Productivity"
tags:
  - "translation"
  - "menu-bar"
  - "ocr"
  - "keyboard-shortcuts"
  - "text-to-speech"
alternativeTo:
  - "deepl"
repository: "https://github.com/jisi71/TranslateHUD"
website: "https://translatehud.com"
license: "MIT"
licenseUrl: "https://github.com/jisi71/TranslateHUD/blob/main/LICENSE"
download: "https://github.com/jisi71/TranslateHUD/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jisi71/TranslateHUD"
  - "https://github.com/jisi71/TranslateHUD/releases/tag/v0.4.14"
  - "https://translatehud.com"
  - "https://github.com/jisi71/TranslateHUD/blob/main/README.en.md"
  - "https://github.com/jisi71/TranslateHUD/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/jisi71/TranslateHUD/blob/main/TranslateHUD/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon-512.png", "credit": "TranslateHUD contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Option-W with text selected and TranslateHUD opens a dark panel where the translation appears as it is written. Press it with nothing selected and you drag a box around part of the screen instead, which helps with images, scanned pages and apps that block copying.

Text in a capture is recognized on the Mac, so the picture itself is never uploaded. Tables keep their rows and columns. If a word was read wrongly, correct it in the panel and translate again.

- Eleven target languages are offered, with Simplified Chinese as the default. Chinese text turns into English.
- The panel can be pinned, and it reads the source or the translation aloud.
- Term notes explain names and abbreviations, in Chinese only.
- A captured QR code shows its contents.

DeepL uses its own translation engine and works after installation. TranslateHUD needs a language model, and you choose which: OpenAI, DeepSeek, OpenRouter, a custom address or Ollama on the same Mac. The developer also runs a service with a small daily allowance, which requires signing in with a phone number or email address and takes up to 1,000 characters at a time.

The service you choose receives the text, plus up to 120 characters on either side of a selection as context. With Ollama that stays on your Mac.

The app was made for Chinese readers, and its documentation is most complete in that language. It asks for Accessibility and Screen Recording. Version 0.4.14 is universal, signed and notarized, and needs macOS 14 or later.
