---
name: "Dranslate"
summary: "Translates the text you select in any app and shows the result in a small window beside it."
category: "Productivity"
tags:
  - "translation"
  - "menu-bar"
  - "languages"
  - "offline"
  - "keyboard-shortcuts"
alternativeTo:
  - "deepl"
repository: "https://github.com/taeStyle/Dranslate"
website: "https://itchworks.net/en/dranslate"
license: "MIT"
licenseUrl: "https://github.com/taeStyle/Dranslate/blob/main/LICENSE"
download: "https://github.com/taeStyle/Dranslate/releases/latest"
freeDownload: true
macos: "15"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/taeStyle/Dranslate"
  - "https://itchworks.net/en/dranslate"
assets:
  - path: ./assets/icon.png
    source: https://github.com/taeStyle/Dranslate/releases/download/v1.2/Dranslate-1.2.dmg
    credit: taeStyle (ITchworks)
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Select a sentence anywhere on your Mac and Dranslate puts a small button next to it. Click it, and the translation opens in a floating window beside the text, even over a full-screen app. You can also press ⌃⌘E or use the Services menu.

The source language is detected, and the target is your Mac's language unless you pick another. Text that is already in that language is translated into English. The window has buttons to copy all of the translation or a part of it, and Esc closes it.

Two engines are available:

- Apple Translation is the default. It works offline once a language is downloaded, covers about 20 languages, and nothing leaves the Mac.
- Gemini is optional and needs your own API key. The text goes to Google, which may use it to improve its services on the free tier.

Gemini also unlocks replies. Write an answer in your language, press Return, and the app copies it translated into the other person's language and tone.

DeepL always sends text to its own service and also corrects writing, while Dranslate can stay entirely on the Mac and only translates.

It needs the Accessibility permission to read a selection. In apps that hide their selected text, the shortcut copies it and then puts your old clipboard back.

Dranslate requires Apple silicon and macOS 15 or later. The app is signed with the developer's own certificate and not notarized, so the first launch has to be approved in Privacy & Security. After an update the Accessibility switch may have to be turned off and on again.
