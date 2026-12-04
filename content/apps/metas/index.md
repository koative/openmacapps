---
name: "mETAS"
summary: "Edits title, cast, rating, cover art, chapters and subtitles of MP4 and M4V files without re-encoding them."
category: "Media"
tags: ["metadata", "video", "mp4", "tagger", "chapters", "subtitles"]
repository: "https://github.com/starbudweiser/mETAS"
website: "https://starbudweiser.github.io/wshowcase/#mETAS"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mETAS/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mETAS/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mETAS", "https://github.com/starbudweiser/mETAS/blob/main/LICENSE", "https://github.com/starbudweiser/mETAS/releases/tag/v1.0.1", "https://github.com/starbudweiser/mETAS/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mETAS window in dark mode, with English labels and three sample films loaded: a poster, title, cast and crew fields, chapter and subtitle controls, the movie list and the empty movie search panel.", "source": "https://github.com/starbudweiser/mETAS/blob/main/docs/screenshot.png", "credit": "mETAS authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mETAS/blob/main/docs/screenshot.png", "credit": "mETAS authors", "license": "MIT (mETAS repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mETAS/releases/download/v1.0.1/mETAS-1.0.1.zip", "credit": "mETAS authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mETAS edits the metadata of MP4 and M4V video files. Open one or several files, fill in the title, cast, director, rating, genre, release date, short and long summaries and the cover art, then save. Video and audio are not re-encoded, so saving is quick even on large files.

- It reads and writes iTunes-style MP4 atoms, including the cast and crew list and the content rating.
- It looks up details and posters on IMDb, Wikidata and Wikipedia without an API key. A TMDb key is optional.
- It splits a file name such as `Movie.Name.2021.1080p.mp4` into a title and a year.
- Chapters come from an XML or TXT file, or one is created every few minutes. Subtitles are embedded from `.srt` files with a time offset, and an OpenSubtitles key turns on online search.
- Metadata can be copied from one file to others, and a whole list can be tagged at once.

Writing chapters and subtitles needs ffmpeg, which you install yourself (`brew install ffmpeg`). The release requires macOS 14 on an Apple silicon Mac and is notarized.

mETAS writes into your files. Keep a copy of anything you cannot replace, or export a copy instead. API keys are kept in the macOS Keychain, and a search sends the movie title to the services above. The interface is in French, English, Spanish and Italian, in light and dark.
