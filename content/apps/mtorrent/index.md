---
name: "mTORRENT"
summary: "Searches several torrent sites at once and downloads the results with a bundled Transmission engine."
category: "Internet"
tags: ["bittorrent", "downloader", "transmission", "search", "mkv", "epub", "kobo"]
repository: "https://github.com/starbudweiser/mTORRENT"
website: "https://starbudweiser.github.io/wshowcase/#mTORRENT"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mTORRENT/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mTORRENT/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mTORRENT", "https://github.com/starbudweiser/mTORRENT/blob/main/LICENSE", "https://github.com/starbudweiser/mTORRENT/releases/tag/v1.0.2", "https://github.com/starbudweiser/mTORRENT/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mTORRENT window in dark mode with a search for ubuntu: sections, languages and filters on the left, a merged result list with seeds, peers, size and sources in the middle, the selected Ubuntu 24.04 ISO details on the right and its download in progress at the bottom.", "source": "https://github.com/starbudweiser/mTORRENT/blob/main/docs/screenshot.png", "credit": "mTORRENT authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mTORRENT/blob/main/docs/screenshot.png", "credit": "mTORRENT authors", "license": "MIT (mTORRENT repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mTORRENT/releases/download/v1.0.2/mTORRENT-1.0.2-macOS-arm64.zip", "credit": "mTORRENT authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mTORRENT searches several torrent sites from one box and downloads what you pick. Type a query, and results from Knaben, Torrent9, The Pirate Bay, YTS and Nyaa come back in a single list with duplicates merged. A download starts in a bundled Transmission engine, which runs as a separate process.

A search tool only finds files. Whether a given file may be downloaded depends on its license and on the law where you live, and the README says you are responsible for what you download. Linux distributions and public-domain films are examples of legal material.

Around the downloader sit a few extras.

- It plays trailers for the films it finds.
- It converts MKV files to MP4, which needs ffmpeg installed separately.
- It converts books to EPUB or KEPUB with the bundled kepubify and sends them to a Kobo e-reader.

mTORRENT is a Swift port of tork by melqtx. Transmission, libevent, MiniUPnPc, libpsl and kepubify ship inside the app with their own licenses, listed in the repository. The release requires macOS 14 on an Apple silicon Mac and is notarized. It checks GitHub once a day for updates and installs them unless you turn that off in Settings. The interface is in French, English, Spanish and Italian.
