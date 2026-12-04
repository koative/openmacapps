---
name: "Seven"
summary: "Translates selected or on-screen text from the menu bar, and takes, annotates and pins screenshots."
category: "Productivity"
tags:
  - translation
  - screenshot-tool
  - screenshots
  - ocr
  - annotation
  - menu-bar
alternativeTo:
  - deepl
repository: "https://github.com/crismakes/Seven"
website: "https://github.com/crismakes/Seven"
license: "MIT"
licenseUrl: "https://github.com/crismakes/Seven/blob/main/LICENSE"
download: "https://github.com/crismakes/Seven/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "crismakes/tap/seven"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/crismakes/Seven"
  - "https://github.com/crismakes/Seven/blob/main/LICENSE"
  - "https://github.com/crismakes/Seven/releases/tag/v0.17.0"
  - "https://github.com/crismakes/homebrew-tap/blob/main/Casks/seven.rb"
  - "https://www.deepl.com/en/macos-app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/crismakes/Seven/releases/download/v0.17.0/Seven-0.17.0.dmg
    credit: cris_sun
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Seven translates text you select in any app when you press its shortcut, and shows the result in a small panel near the pointer. For text you cannot select, such as subtitles or words inside an image, a second shortcut lets you draw a box; Apple Vision reads the text on your Mac and passes it on.

Translate and Replace works in editable fields. Select a reply you wrote in one language, press the shortcut, and Seven checks the field and selection before writing the translation back in place.

- Services include Apple Translation, Youdao, Google and an offline English–Chinese dictionary, plus OpenAI, Claude, Gemini or DeepSeek with your own key.
- Custom prompts summarise or rewrite text in the same panel.
- History and favourites are searchable and export as JSON or Markdown.
- Screenshots cover regions, windows and scrolling pages, with arrows, numbered callouts, pixelation and a spotlight.
- Floating pins keep an image or text above other windows, with adjustable zoom and opacity.

The interface comes in English, Simplified and Traditional Chinese, Japanese, Korean and Spanish. Seven needs Accessibility access for selections and replacement, and Screen Recording for captures.

DeepL's Mac app also translates a selection by shortcut, but only through DeepL's own service. Seven lets you choose and order several engines, including on-device ones.

It runs on macOS 14 or later as a Universal build for Apple silicon and Intel. Releases are notarized and update themselves, and a cask in the developer's own Homebrew tap installs the same disk image.
