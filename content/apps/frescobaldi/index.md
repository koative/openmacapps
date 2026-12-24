---
name: "Frescobaldi"
summary: "A LilyPond sheet music editor with a linked score preview, a score wizard, MIDI playback and music editing tools."
category: "Media"
tags:
  - notation
  - music
  - text-editor
  - lilypond
  - cross-platform
repository: https://github.com/frescobaldi/frescobaldi
website: https://www.frescobaldi.org
license: "GPL-2.0-or-later"
licenseUrl: https://github.com/frescobaldi/frescobaldi/blob/master/LICENSE
download: https://github.com/frescobaldi/frescobaldi/releases
arch: both
homebrew: "frescobaldi"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/frescobaldi/frescobaldi
  - https://github.com/frescobaldi/frescobaldi/blob/master/LICENSE
  - https://github.com/frescobaldi/frescobaldi/releases
  - https://github.com/frescobaldi/frescobaldi/wiki/How-to-install-Frescobaldi-on-Mac-OS-X
  - https://www.frescobaldi.org
assets:
  - path: ./assets/icon.png
    source: https://github.com/frescobaldi/frescobaldi/blob/master/frescobaldi/icons/org.frescobaldi.Frescobaldi.icns
    credit: "Frescobaldi contributors"
    license: "GPL-2.0-or-later; upstream project asset, trademarks retained"
---

Open a `.ly` file or use the Score Wizard, run LilyPond, and click notes in the score to jump back to their source lines. Frescobaldi pairs a LilyPond text editor with a score preview that updates when you run LilyPond, so you can fix engraving errors beside the output.

- Write music with syntax highlighting, autocomplete, auto-indent, code formatting, and a configurable outline view for long scores.
- Proof-listen LilyPond MIDI output with the built-in player, or capture notes directly from a MIDI input device.
- Transpose passages, switch between relative and absolute pitches, change note-name languages, adjust rhythms, and hyphenate lyrics using word-processor dictionaries.
- Insert dynamics, spanners, and articulations from the Quick Insert panel, store reusable code in the Snippet Manager, and update syntax with `convert-ly` diffs.
- Import ABC, MIDI, and MusicXML through LilyPond's converters, or try the experimental MusicXML export.

Frescobaldi works with multiple versions of LilyPond and picks the right one automatically. When a piece is finished, you can run LilyPond without point-and-click links to produce a smaller PDF. It also includes a built-in LilyPond documentation browser, dark and light icon themes on macOS, and customizable colors, fonts, and shortcuts.

Built in Python and PyQt under the GPL-2.0-or-later license, Frescobaldi publishes separate disk images for Apple silicon and Intel Macs. MusicXML export remains experimental.
