---
name: "EMU-Script"
summary: "Text-based music composition with a script editor, a multi-track MIDI sequencer and a sheet view that scrolls during playback."
category: "Media"
tags:
  - music
  - sequencer
  - audio
  - scripting
repository: "https://github.com/sylvain-pearson/EMU-Script"
website: "https://sylvain-pearson.github.io/EMU-Script/"
license: "MIT"
licenseUrl: "https://github.com/sylvain-pearson/EMU-Script/blob/main/LICENSE"
download: "https://github.com/sylvain-pearson/EMU-Script/releases/latest"
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sylvain-pearson/EMU-Script"
  - "https://github.com/sylvain-pearson/EMU-Script/blob/main/LICENSE"
  - "https://github.com/sylvain-pearson/EMU-Script/releases/latest"
  - "https://sylvain-pearson.github.io/EMU-Script/Doc/User-Manual.html"
  - "https://sylvain-pearson.github.io/EMU-Script/"
  - "https://sylvain-pearson.github.io/EMU-Script/manuals/User-Manual.html"
  - "https://sylvain-pearson.github.io/EMU-Script/manuals/Reference-Manual.html"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Emu Script editing a short composition as text, with the playlist and instruments listed in the sidebar."
    source: "https://github.com/sylvain-pearson/EMU-Script/blob/34e45bfdb6729efc7f9f33569f98abe98aa57fc1/docs/manuals/assets/script-editor.png"
    credit: "EMU-Script contributors"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/sylvain-pearson/EMU-Script/releases/download/EMU_V1.1/EMU-Script.app.zip"
    credit: "Sylvain Pearson"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/sylvain-pearson/EMU-Script/blob/34e45bfdb6729efc7f9f33569f98abe98aa57fc1/docs/manuals/assets/script-editor.png"
    credit: "EMU-Script contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
---

You write a piece in EMU-Script as text, start playback, and hear it played over MIDI. A script names the tempo, time signature and playlist, lists your instruments, then spells out each section in notes, written as letters or as numbers from 1 to 7.

The language has shortcuts for the repetitive parts of electronic music:

- Named sequences you can reuse with different notes
- Chord functions, strums and arpeggios
- A compact notation for drum parts
- Marks that repeat a bar or fill out a section
- Lyrics and a chord progression alongside the notes

Switch from the editor to the sheet view to see the same music on a simplified staff with three lines per octave. It scrolls during playback and can be zoomed, and you can mute single instruments while you listen.

The app makes no sound of its own. It sends notes, control changes and program changes to a hardware synthesizer or a MIDI virtual instrument, and it cannot load plugins. For virtual instruments, you set up virtual ports in Audio MIDI Setup. Recording the result takes a separate audio app.

It requires macOS 26 or later. Version 1.2 also improves iPad support, though the developer does not yet consider that build ready for production use.
