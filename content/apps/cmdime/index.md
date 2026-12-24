---
name: "CmdIME"
summary: "Input-source switcher: tap a modifier key or press a shortcut to jump straight to any installed input method."
category: "Utilities"
tags:
  - keyboard
  - keyboard-shortcuts
  - menu-bar
  - input
repository: "https://github.com/ShunmeiCho/cmd-ime"
website: "https://shunmeicho.github.io/cmd-ime/"
license: "MIT"
licenseUrl: "https://github.com/ShunmeiCho/cmd-ime/blob/main/LICENSE"
download: "https://github.com/ShunmeiCho/cmd-ime/releases"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ShunmeiCho/cmd-ime"
  - "https://github.com/ShunmeiCho/cmd-ime/blob/main/LICENSE"
  - "https://github.com/ShunmeiCho/cmd-ime/releases"
  - "https://shunmeicho.github.io/cmd-ime/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/ShunmeiCho/cmd-ime/releases/download/v0.18.4/CmdIME.zip"
    credit: "Shunmei Cho"
    license: "MIT; upstream app icon, trademarks retained"
---

Assign each installed input source its own modifier tap or shortcut so one press selects the exact language you want, without cycling. CmdIME confirms that macOS switched and retries when it does not. Normal chords like Command+C stay separate from modifier taps, and holds past 0.8 seconds do not trigger a switch.

An indicator near the caret confirms every change, including switches from Control+Space, the Globe key, or the menu bar. On macOS 14 and later, it hides the system's own badge while its switch indicator is turned on.

- Slot board: organize input sources into slots, bind single taps, double taps, or shortcuts, and pair two slots on a toggle key.
- Context rules: switch per app, per terminal program (with pane tracking in Herdr), or per website in Safari and Chrome, and restore your source after password fields.
- Themes: choose built-in indicator styles, including Liquid Glass on macOS 26 and later, or add custom JSON themes and fonts.
- Tools: export and import settings, automate switches with keyboardctl, and install in-app updates checked every six hours.

CmdIME requires macOS 13 or later on Apple silicon; Intel Macs are not supported. Grant Accessibility and Input Monitoring permissions. Because this preview build is signed but not notarized, browser zip downloads trigger Gatekeeper; the README's shell installer checks the SHA-256 checksum instead. Website rules read only the active page address without saving it, and per-app history stays in memory only.
