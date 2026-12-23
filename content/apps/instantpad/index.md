---
name: "InstantPad"
summary: "Plays sounds from a pad grid into calls and games, mixed with your microphone, and changes your voice with live effects."
category: "Media"
tags:
  - soundboard
  - voice-changer
  - audio
  - keyboard-shortcuts
  - cross-platform
alternativeTo:
  - voicemod
repository: "https://github.com/eljonathas/InstantPad"
website: "https://github.com/eljonathas/InstantPad"
license: "MIT"
licenseUrl: "https://github.com/eljonathas/InstantPad/blob/main/LICENSE"
download: "https://github.com/eljonathas/InstantPad/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/eljonathas/InstantPad"
  - "https://github.com/eljonathas/InstantPad/blob/main/LICENSE"
  - "https://github.com/eljonathas/InstantPad/releases/tag/v2.3.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/eljonathas/InstantPad/blob/main/apps/desktop/src-tauri/icons/icon.png
    credit: Jonathas Andrade (eljonathas)
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

InstantPad mixes your microphone with sounds you trigger and sends both to a virtual audio cable, which Discord or a game then uses as its microphone. Sounds sit on a grid of pads that you click or play from the numeric keypad.

The MyInstants library is built in, so you can search it, preview a sound on your headphones and save it to a pad. Your own MP3, WAV, M4A, AAC and FLAC files work too. A cutting tool splits one long file into pieces, each on its own pad.

Voice effects live behind the Voice key and apply while you talk:

- Thin, deep, feminine, ghost and ogre voices, each with its own knobs, add a delay of about 40 ms.
- An AI voice changes the timbre on your own computer, after a model download of about 180 MB, and lags by about a third of a second.
- A cloned voice can be made from 20 seconds to 5 minutes of speech. Clone only a voice whose owner agreed.

Voicemod pairs a voice changer with a soundboard in the same way and adds a large catalog of finished voices. InstantPad has a handful of effects, plus the voices you clone.

On the Mac the cable is BlackHole. The `.pkg` installer downloads and installs it for you, while the `.dmg` leaves that step to you. Version 2.3.0 has separate Apple silicon and Intel builds. The Intel build declares macOS 10.13. Neither is notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
