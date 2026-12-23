---
name: "PianoFlow"
summary: "Turns MIDI files into sheet music and falling notes, and listens while you practice on a piano or MIDI keyboard."
category: "Education"
tags:
  - "music"
  - "learning"
  - "notation"
  - "audio"
repository: "https://github.com/samuelsluiter-cyber/PianoFlow"
website: "https://samuelsluiter-cyber.github.io/"
license: "MIT"
licenseUrl: "https://github.com/samuelsluiter-cyber/PianoFlow/blob/main/LICENSE"
download: "https://github.com/samuelsluiter-cyber/PianoFlow/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
homebrew: "samuelsluiter-cyber/tap/pianoflow"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/samuelsluiter-cyber/PianoFlow"
  - "https://samuelsluiter-cyber.github.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/samuelsluiter-cyber/PianoFlow/releases/download/v1.1.0/PianoFlow-1.1.0-macOS-arm64.zip
    credit: Samuel Sluiter
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PianoFlow opens a MIDI file, writes it out as piano sheet music and follows along as you play. You can watch the notes fall towards the keys, read the scrolling score, or see both at once. A full-page view shows the whole piece, and dragging over some measures selects them for practice.

It hears you in one of three ways. A MIDI keyboard connects over USB or Bluetooth, an acoustic piano is picked up by the microphone, and the Mac's own keyboard will do for a quick try.

Practice tools slow a piece down to a manageable size:

- Wait Mode stops until you hit the right note.
- Loops repeat the measures you choose.
- Tempo can be set to 50, 75 or 100 percent.
- Left and right hand are split automatically, with a guess by hand span if the file does not say.

No MIDI files at hand? The app has a catalog of several hundred free classical pieces from the Mutopia Project, sorted by difficulty. There are also trainers for sight-reading, scales, Hanon exercises and ear training, and a page that tracks minutes, accuracy and streaks.

A score made from MIDI is an interpretation, so expect it to differ from a printed edition in places. PDF scores and MusicXML are not supported.

The interface is in English and German, with German note names if you want them. The download is for Apple silicon and macOS 14 or later. It is ad-hoc signed and not notarized, so macOS warns at first launch, and the project gives a Terminal command that clears the warning.
