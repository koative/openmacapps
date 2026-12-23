---
name: "VoiceBridge"
summary: "Types on your Mac what you dictate into a phone, through a web page opened from a QR code."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - menu-bar
  - input
  - cross-platform
repository: "https://github.com/diegoyleowu/VoiceBridge"
website: "https://github.com/diegoyleowu/VoiceBridge"
license: "MIT"
licenseUrl: "https://github.com/diegoyleowu/VoiceBridge/blob/main/LICENSE"
download: "https://github.com/diegoyleowu/VoiceBridge/releases/latest"
freeDownload: true
macos: "12"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/diegoyleowu/VoiceBridge"
  - "https://github.com/diegoyleowu/VoiceBridge/blob/main/LICENSE"
  - "https://github.com/diegoyleowu/VoiceBridge/releases/tag/v0.2.0"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/diegoyleowu/VoiceBridge/releases/download/v0.2.0/VoiceBridge-macos.zip"
    credit: "diegoyleowu"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

VoiceBridge borrows the voice typing of your phone's keyboard. Start it on the Mac, scan the QR code with the phone, and a web page with a text box opens. Tap the microphone on the phone keyboard, speak, and press Type on computer. The text lands in whatever field has the cursor on the Mac. A second button also presses Return, so you can hold a whole chat by voice.

Nothing is installed on the phone, and any phone with a browser and a voice keyboard will do. Recognition is done by that keyboard, so languages, punctuation and privacy are those of Google, Apple or whoever made it. VoiceBridge itself receives only the finished text, over your own Wi-Fi, without an account or a server elsewhere.

That design has a few consequences:

- Phone and Mac must be on the same local network.
- Traffic is plain HTTP, protected by a pairing code but not encrypted. Use it only on Wi-Fi you trust.
- Anyone with the pairing code can paste text and press Return on your Mac, so do not share a picture of the QR code. You can reset the pairing from the menu.
- Text goes to the window in front at the moment you tap, by way of the clipboard.

The menu bar item shows the code again and holds the settings. The page and the Mac app come in 20 languages.

Version 0.2.0 needs macOS 12 or later. The Mac download contains an Apple silicon build only, ad-hoc signed and not notarized, so the first launch has to be allowed by hand. Without the Accessibility permission the text is copied, and you paste it yourself.
