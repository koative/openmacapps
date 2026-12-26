---
name: AudioSmith
summary: Makes speech, cloned voices, audiobooks, dubs and transcripts on your Mac with models that run offline.
category: AI
tags:
  - local-ai
  - audio
  - speech
  - transcription
  - dictation
  - mcp
alternativeTo:
  - elevenlabs
repository: https://github.com/hehehai/AudioSmith
website: https://actnow.dev/audiosmith
license: AGPL-3.0
licenseUrl: https://github.com/hehehai/AudioSmith/blob/main/LICENSE
download: https://github.com/hehehai/AudioSmith/releases/latest
freeDownload: true
macos: '15'
arch: apple-silicon
notarized: true
featured: false
added: '2026-12-26'
verified: '2026-12-26'
sources:
  - https://github.com/hehehai/AudioSmith
  - https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/README.md
  - https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/docs/local-api.md
  - https://github.com/hehehai/AudioSmith/blob/main/LICENSE
  - https://github.com/hehehai/AudioSmith/releases/tag/v0.5.4
  - https://actnow.dev/audiosmith
  - https://actnow.dev/legal/privacy
assets:
  - path: ./assets/icon.png
    source: https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/resources/icon.png
    credit: hehehai and the AudioSmith contributors
    license: AGPL-3.0 repository asset; AudioSmith name and icon retained by the project
  - path: ./assets/text-to-speech.webp
    source: https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/docs/images/tts-generate.webp
    credit: hehehai and the AudioSmith contributors
    license: AGPL-3.0
  - path: ./assets/dub.webp
    source: https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/docs/images/dub.webp
    credit: hehehai and the AudioSmith contributors
    license: AGPL-3.0
screenshots:
  - src: ./assets/text-to-speech.webp
    alt: The Text to speech page of AudioSmith with a short script, the voice and model settings and the latest take.
    source: https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/docs/images/tts-generate.webp
    credit: hehehai and the AudioSmith contributors
  - src: ./assets/dub.webp
    alt: The dub editor of AudioSmith with a video, its translated lines and a timeline.
    source: https://github.com/hehehai/AudioSmith/blob/a4662e5b6d64e7034b5d7c50330ad5612c813988/docs/images/dub.webp
    credit: hehehai and the AudioSmith contributors
icon: ./assets/icon.png
---

Paste a script, pick a voice and press Generate, and AudioSmith speaks it on your Mac's own chip. You can use a built-in voice, describe a new one in words or clone one from a short recording. Other pages in the same window take on longer jobs:

- Stories gives each character in a script its own voice.
- Audiobook turns an EPUB or a text file into an M4B with chapters.
- Dub translates a video and speaks each line in a clone of the original speaker's voice.
- Speech to text transcribes recordings and marks who said what.
- Dictation types what you say into any app.

There is also a voice isolator and a page that generates songs. Scripts and coding agents can use the app through a local API or an MCP server.

ElevenLabs does this work on its servers. Here everything depends on your Mac, and the models are a separate download of 1.3 to 17 GB. The smallest pack runs with 8 GB of memory. Dubbing belongs to a pack meant for 24 GB. After the download the app works offline, though translation can go to a cloud service if you connect one.

One optional model, OmniVoice, is limited to non-commercial use. Generated audio carries an inaudible watermark, which you can turn off under Privacy.

The app has no sign-in and collects no usage data, according to its developer. It checks for updates once a day. The GitHub download is signed and notarized and needs no account, while the copy on the developer's website asks for a free one.
