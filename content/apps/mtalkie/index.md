---
name: "mTALKIE"
summary: "Lists, plays and exports the voice lines stored in classic adventure game files as WAV, AIFF or FLAC."
category: "Media"
tags: ["game-audio", "voice", "extractor", "adventure-games", "scumm", "wav", "flac"]
repository: "https://github.com/starbudweiser/mTALKIE"
website: "https://starbudweiser.github.io/wshowcase/#mTALKIE"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mTALKIE/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mTALKIE/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mTALKIE", "https://github.com/starbudweiser/mTALKIE/blob/main/LICENSE", "https://github.com/starbudweiser/mTALKIE/releases/tag/v2.2.2", "https://github.com/starbudweiser/mTALKIE/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mTALKIE window with a demo voice file open: file details and export format on the left, and on the right a list of 30 numbered lines with their text, waveform, length and offset, three of them selected.", "source": "https://github.com/starbudweiser/mTALKIE/blob/main/docs/screenshot.png", "credit": "mTALKIE authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mTALKIE/blob/main/docs/screenshot.png", "credit": "mTALKIE authors", "license": "MIT (mTALKIE repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mTALKIE/releases/download/v2.2.2/mTALKIE-2.2.2.zip", "credit": "mTALKIE authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mTALKIE opens the speech files of classic adventure games. Drop a voice file, or the game or its folder, and the app finds the right file, lists every line with its spoken text, length and waveform, and plays it. You then export all lines or a selection as WAV, AIFF or FLAC.

It reads the formats of LucasArts (SCUMM, iMUSE, GrimE), Sierra, Revolution, Interplay, Telltale and other studios. Examples are `MONSTER.SOU` from Day of the Tentacle, `RESOURCE.AUD` from Sierra SCI32 games, `ThimbleweedPark.ggpack2` and `queen.1c` from Flight of the Amazon Queen. Doom and Build engine games work too, for their sounds. The repository lists every supported game and file.

- Double-click or press Space to play a line, or drag one to the Finder to get a WAV.
- File names follow a pattern built from the file, line number, offset and text.
- The 8-bit WAV export is a bit-exact copy of the original samples.
- Lines can be sent to mCASTING, a voice-casting app from the same developer.

Original files are never modified. You need your own copies of the games, and the lines are copyrighted, so the README limits use to private use and tests. The release requires macOS 15 on an Apple silicon Mac and is notarized. It has no ffmpeg or other dependency. The interface is in French, English, Spanish and Italian.
