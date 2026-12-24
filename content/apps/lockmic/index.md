---
name: "LockMic"
summary: "Menu bar tool that mutes all microphones with a global hotkey, push-to-talk shortcuts and an on-screen indicator."
category: "Utilities"
tags:
  - microphone
  - menu-bar
  - keyboard-shortcuts
  - audio
  - privacy
repository: "https://github.com/oochernyshev/lockmic"
website: "https://github.com/oochernyshev/lockmic"
license: "MIT"
licenseUrl: "https://github.com/oochernyshev/lockmic/blob/main/LICENSE"
download: "https://github.com/oochernyshev/lockmic/releases"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/oochernyshev/lockmic"
  - "https://github.com/oochernyshev/lockmic/blob/main/LICENSE"
  - "https://github.com/oochernyshev/lockmic/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/oochernyshev/lockmic/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "WIXEE.AI"
    license: "MIT; upstream app icon, trademarks retained"
---

Press `⌘⇧M` or click the menu bar icon to mute every microphone on your Mac through Core Audio, covering Zoom, Teams, Meet, FaceTime, and browsers at once. While muted, LockMic also sets each device's input volume to zero and restores it on unmute, so apps that unmute the hardware still record silence.

- Customizable shortcuts cover toggle, mute-only, unmute-only, push to talk, push to mute, and push to flip, with conflict warnings.
- A safety net re-applies mute when an app unmutes hardware, when devices switch, and every two seconds.
- An optional toast and a draggable per-display floating indicator let you check status and toggle mute with a click.
- An optional Calendar countdown card appears two minutes before a meeting, with snooze and an escalating alert sound.
- Optional recording mixes the default microphone and system playback into a dated AAC file, stopping after silence if enabled.

LockMic requires macOS 14 Sonoma or later; building from source needs Xcode 15 or newer and XcodeGen. Direct downloads are Developer ID signed and notarized, while Homebrew 6 or newer requires running `brew trust --cask oochernyshev/lockmic/lockmic` once. Virtual audio devices appear in preferences but are ignored.

Muting and the indicator need no microphone permission. Recording asks for microphone and system audio capture access only when you start it, saves locally, and never uploads audio. The free app is MIT-licensed, though the owner states future Pro features may carry different terms.
