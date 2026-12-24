---
name: "Ghbdtn"
summary: "Converts text typed in the wrong English or Russian layout when you tap ⌥⌘, and switches the active input source."
category: "Utilities"
tags:
  - keyboard
  - keyboard-customization
  - menu-bar
  - native
repository: "https://github.com/achubnet/Ghbdtn"
website: "https://github.com/achubnet/Ghbdtn"
license: "MIT"
licenseUrl: "https://github.com/achubnet/Ghbdtn/blob/main/LICENSE"
download: "https://github.com/achubnet/Ghbdtn/releases/latest"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/achubnet/Ghbdtn"
  - "https://github.com/achubnet/Ghbdtn/blob/main/LICENSE"
  - "https://github.com/achubnet/Ghbdtn/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/achubnet/Ghbdtn/releases/download/v1.1/Ghbdtn-1.1.dmg
    credit: Ghbdtn contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tap ⌥⌘ after typing in the wrong keyboard layout to rewrite English as Russian or Russian as English without deleting your words. Ghbdtn converts the current selection, or the last word before the cursor including symbols, and switches the active layout to match the last converted letter.

Because it flips each character individually, mixed Latin and Cyrillic text converts while keeping letter case intact, and the key map comes from the layouts already enabled in macOS via UCKeyTranslate. Your clipboard is restored after each paste. In menu bar apps without Edit menus, it falls back to reading and writing the text field through the Accessibility API. The app runs event-driven. Launch at login is enabled by default, and it uses 0% CPU when idle and about 20 MB of RAM.

Ghbdtn requires macOS 13 or later. You need one Latin and one Cyrillic keyboard layout enabled. It also needs Accessibility permission to watch the global hotkey and send ⌘C and ⌘V. If you build from source with ad-hoc signing, macOS resets that permission after each rebuild.

The release binary is not notarized by Apple, so macOS blocks the first launch until you click Open Anyway in Privacy & Security.
