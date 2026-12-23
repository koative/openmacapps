---
name: "YuE2 Studio"
summary: "Generates full songs with vocals from a style and lyrics on your own Mac, with an editable score, stems and a song library."
category: "AI"
tags:
  - music-generation
  - music
  - local-ai
  - midi
  - mcp
  - cross-platform
alternativeTo:
  - suno
repository: "https://github.com/timoncool/YuE2-Studio"
website: "https://timoncool.github.io/YuE2-Studio/"
license: "MIT"
licenseUrl: "https://github.com/timoncool/YuE2-Studio/blob/main/LICENSE"
download: "https://github.com/timoncool/YuE2-Studio/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/timoncool/YuE2-Studio"
  - "https://github.com/timoncool/YuE2-Studio/blob/main/LICENSE"
  - "https://github.com/timoncool/YuE2-Studio/blob/main/guides/en/getting-started.md"
  - "https://github.com/timoncool/YuE2-Studio/releases/tag/v6.1.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/timoncool/YuE2-Studio/blob/main/desktop/src-tauri/icons/128x128@2x.png
    credit: Ilya Timonin (Nerual Dreming)
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

YuE2 Studio writes a song from a description. Type a style such as "synth-pop, 108 BPM, warm bass", add lyrics or leave them out for an instrumental, and the finished recording lands in the library.

Several open music models run behind the same form, among them YuE2, ACE-Step 1.5 and MiniMax Music 3. The studio suggests a set for your hardware and downloads it after you confirm, so expect 4 to 10 GB for one YuE2 set. OpenRouter models are optional and run in the cloud.

- YuE2 also returns the score. Change its notes, chords or key and render the song again.
- Covers sing a recording's melody in another style, and a song can be extended by up to two minutes.
- Six stems, a mixer and a MIDI editor help you rework a take.
- Songs export as WAV, FLAC or MP3, with tags, lyrics and a cover in the file.

Suno makes songs on its own servers. Here the work happens on your Mac, and it takes time: the project reports about 8 minutes for a 3-minute song with 24 GB of memory, and about 15 minutes with 16 GB. Training a voice or style needs an NVIDIA card, so it does not work on a Mac.

The developer works on Windows and calls the Mac build experimental. It needs Apple silicon and macOS 13, and it is not notarized, so the first launch needs your approval. Anonymous usage statistics are switched on in the setup screen until you uncheck them. The project now calls itself UMS, but the app keeps the YuE2 Studio name.
