---
name: "Noodle"
summary: "Shows the key, tempo, scales and chords of the song playing in Spotify or Apple Music."
category: "Media"
tags:
  - music
  - spotify
  - audio
  - widgets
repository: "https://github.com/richstokes/Noodle"
website: "https://github.com/richstokes/Noodle"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0 covers the app: personal use, study, hobby projects and nonprofit work may use, change and share it. Commercial use is not permitted. The table of song keys derived from Hooktheory is under CC BY-NC-SA 3.0. This is not an open-source licence."
licenseUrl: "https://github.com/richstokes/Noodle/blob/main/LICENSE"
download: "https://github.com/richstokes/Noodle/releases/latest"
freeDownload: true
macos: "14.4"
arch: both
notarized: true
homebrew: richstokes/tap/noodle
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/richstokes/Noodle"
  - "https://github.com/richstokes/Noodle/blob/main/LICENSE"
  - "https://github.com/richstokes/Noodle/releases/tag/v0.1.20"
assets:
  - path: ./assets/icon.png
    source: https://github.com/richstokes/Noodle/blob/main/icon/AppIcon.icns
    credit: Noodle contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Noodle helps you play along with whatever is on. When a song starts in Spotify or Apple Music, the window names its key and tempo and draws a fitting scale on a guitar fretboard or a piano keyboard. The chords of that key are listed too, and a click shows how to play each one.

- Scales go past major, minor and pentatonic to modes such as Dorian and Mixolydian.
- The fretboard scrolls up to fret 24, or can show only the first position.
- Arrows step through chord shapes along the neck, or through inversions on the piano.
- A chordbook looks up any chord, whatever is playing.
- The window can stay above others while your hands are on the instrument.

The key comes from a table of about 14,000 songs when the title is known. Otherwise small models on the Mac listen to a 30-second preview from Deezer or iTunes and then to the song itself.

It is not always right. The project's own figures are 85 to 90 percent for the key of songs in the table, about 70 percent for others and about 79 percent for tempo, where most errors are half or double. You can correct the key by hand, and the choice is remembered for that song.

Two permissions are requested: control of Spotify or Music to read the current song, and recording of system audio. The microphone is not used and nothing is saved. The titles you play are looked up at Deezer and iTunes.

Version 0.1.20 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 14.4 or later.
