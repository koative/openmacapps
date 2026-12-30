---
name: "Pixlift"
summary: "Takes screenshots, records the screen and copies text or a color from any spot, each on its own shortcut."
category: "Utilities"
tags:
  - "screenshot"
  - "screen-recording"
  - "ocr"
  - "color-picker"
  - "keyboard-shortcuts"
repository: "https://github.com/geragarazagh/pixlift"
website: "https://geragaraza.com/apps/pixlift/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/pixlift/blob/main/LICENSE"
download: "https://github.com/geragarazagh/pixlift/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/pixlift"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/pixlift"
  - "https://github.com/geragarazagh/pixlift/releases/tag/v0.8"
  - "https://geragaraza.com/apps/pixlift/"
  - "https://github.com/geragarazagh/pixlift/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/pixlift/blob/main/skills/pixlift/SKILL.md"
  - "https://github.com/geragarazagh/pixlift/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/pixlift/blob/main/docs/icon.png", "credit": "Pixlift contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Each job in Pixlift has a key of its own. One takes a selected area, another records the screen, a third copies the text inside the area you draw, and a fourth copies the color under the pointer as a HEX code. Every screenshot or recording can be saved to a folder, put on the clipboard, or both, and you choose that separately for pictures and for video.

- Recordings are MP4 files with system audio and, if you want it, the microphone.
- Text recognition runs on the Mac and joins the lines of a wrapped paragraph. Code, lists and tables keep their lines.
- When a selection holds no text, a QR code or barcode in it is read instead.
- Pressing the area key again while the crosshair is up takes the same area as last time.

There is no editor: Pixlift does not draw arrows or blur parts of a picture. If the app or the Mac stops in the middle of a recording, the next launch recovers what was written, short of roughly the last ten seconds.

`pixlift-cli` offers screenshots, text recognition and colors in Terminal. A separate edition without any window is set up entirely from there.

Pixlift asks for the Screen Recording permission. Version 0.8 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
