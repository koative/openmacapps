---
name: "Meboki"
summary: "Checks English spelling and grammar in any app with an AI model on your Mac and underlines each mistake."
category: "Writing"
tags:
  - writing
  - spellcheck
  - proofreading
  - local-ai
  - menu-bar
  - privacy
alternativeTo: ["grammarly"]
repository: "https://github.com/mebokihq/meboki"
website: "https://meboki.com/"
license: "GPL-3.0"
licenseUrl: "https://github.com/mebokihq/meboki/blob/master/LICENSE"
download: "https://github.com/mebokihq/meboki/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/mebokihq/meboki"
  - "https://github.com/mebokihq/meboki/blob/master/LICENSE"
  - "https://github.com/mebokihq/meboki/releases/latest"
  - "https://meboki.com/"
  - "https://www.grammarly.com/desktop/mac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mebokihq/meboki/blob/master/App/Art/AppIcon.icns
    credit: Meboki contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Meboki proofreads English as you type in other apps. Pause in a text field and it draws wavy underlines under mistakes, colored by kind. Click one to see the fix, then press Return to apply every fix or Shift-Return for just that one, and Command-Z in your app undoes it.

The checking runs on your Mac. Meboki downloads Gemma 4 and runs it through a bundled llama.cpp server, or on macOS 26 with Apple Intelligence turned on it can use Apple's on-device model with no download. A cloud model with your own OpenRouter or OpenAI key is optional and off by default.

- It works in native text fields, Safari, Chrome and web editors such as Gmail, Notion and Slack.
- Control-Option-G checks a field on demand, including search boxes and code editors that it skips automatically.
- US or UK English, a casual mode for chat apps, and On, Casual or Off per app.
- Canvas editors such as Google Docs are out of reach, since Meboki reads text through Accessibility.

Grammarly also suggests changes to tone and clarity. Meboki sticks to errors, and with a local model your text stays on the Mac. The signed app starts with a 7-day trial. After that, on-demand checks stay free, while checking as you type and some popup styles need a licence key. It requires an Apple silicon Mac with macOS 14 or later and about 5 GB of disk for the model. The download is notarized by Apple.
