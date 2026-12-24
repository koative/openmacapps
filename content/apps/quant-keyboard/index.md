---
name: "Quant Keyboard"
summary: "Offline menu bar tool that catches words typed in the wrong keyboard layout, retypes them and switches the layout."
category: "Utilities"
tags:
  - keyboard
  - offline
  - menu-bar
alternativeTo:
  - punto-switcher
repository: "https://github.com/avklyuev79-hash/quant-keyboard"
website: "https://quant-agency.ru/besplatno.html"
license: "MIT"
licenseUrl: "https://github.com/avklyuev79-hash/quant-keyboard/blob/main/LICENSE"
download: "https://github.com/avklyuev79-hash/quant-keyboard/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/avklyuev79-hash/quant-keyboard"
  - "https://github.com/avklyuev79-hash/quant-keyboard/blob/main/LICENSE"
  - "https://github.com/avklyuev79-hash/quant-keyboard/releases/latest"
  - "https://quant-agency.ru/besplatno.html"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/avklyuev79-hash/quant-keyboard/main/QuantKeyboard/Resources/AppIcon-1024.png"
    credit: "Quant (quant-agency.ru)"
    license: "Trademark of Quant (quant-agency.ru); not covered by the MIT code license; trademarks retained"
---

Type a word in the wrong keyboard layout, and Quant Keyboard erases it, retypes the word properly, and switches your input source. A hotkey converts a selected paragraph or the last word using double Shift, Option, or Alt+Shift, and restores your clipboard afterward.

Unlike Punto Switcher, Quant Keyboard relies on its own probabilistic n-gram model instead of block lists of impossible letter combinations. Optional toggles handle double capitals, spaces after commas, and common typos. When you undo a correction several times, the app suggests adding that word to your exceptions. You can also pause switching in selected apps from the menu bar, where it sits without a Dock icon.

It requires macOS 13 or later on Apple silicon and asks for Accessibility permission to read keystrokes. Because the DMG is not notarized, allow the first launch in Privacy & Security or by right-clicking and choosing Open.

The developer says nothing leaves your Mac, with no telemetry or network use. Typed words stay in memory only until a space, punctuation mark, or app switch, and macOS Secure Input pauses capture in password fields. Local diagnostic logs remain off unless enabled in Terminal. The MIT license covers the code, not the Quant name, logo, or visual identity.
