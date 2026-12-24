---
name: "LTX Video Generator"
summary: "Generates video clips from text or images on your own Mac with LTX and MiniMax H3 models, plus a queue and history."
category: "AI"
tags:
  - video
  - local-ai
  - models
repository: https://github.com/james-see/ltx-video-mac
website: https://james-see.github.io/ltx-video-mac/
license: "MIT"
licenseUrl: https://github.com/james-see/ltx-video-mac/blob/main/LICENSE
download: https://github.com/james-see/ltx-video-mac/releases
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/james-see/ltx-video-mac
  - https://github.com/james-see/ltx-video-mac/blob/main/LICENSE
  - https://github.com/james-see/ltx-video-mac/releases
  - https://james-see.github.io/ltx-video-mac/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/james-see/ltx-video-mac/main/LTXVideoGenerator/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "James Campbell"
    license: "MIT; upstream project icon, trademarks retained"
---

Type a prompt or pick a still image and LTX Video Generator renders a short video clip on your Mac. It runs LTX-2, LTX-2.3 and LTX-2.5 through MLX, and also supports MiniMax H3. Jobs wait in a queue, finished clips go into a history, and presets save your settings.

The audio-capable LTX models generate a synchronized soundtrack. You can add narration with local MLX-Audio or with ElevenLabs. Background music needs an ElevenLabs API key, so that text goes to their cloud service. A REST API, off until you enable it, takes generation requests on `127.0.0.1`.

Plan for large downloads. The app needs Python 3.10 or later and offers to install missing packages. Model weights come from Hugging Face on first use: the default LTX-2.3 model is about 22 GB, while LTX-2.5 and MiniMax H3 can exceed 90 GB. MiniMax H3 also asks you to accept its own license. Its `h3` program is not in the download, so you have to build it yourself.

The requirements are an Apple silicon Mac, macOS 14 or later and 32 GB of memory, with 64 GB or more recommended for larger models and resolutions. The app is free and MIT licensed.
