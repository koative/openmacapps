---
name: "Prism Download Manager"
summary: "A download manager that splits files over many connections, resumes after crashes and takes links from browser extensions."
category: "Internet"
tags:
  - download-manager
  - downloads
  - bittorrent
  - video
  - cross-platform
alternativeTo:
  - internet-download-manager
  - free-download-manager
repository: https://github.com/FortoGraphy/prism-download-manager
website: https://prismdl.site/
license: "MIT"
licenseUrl: https://github.com/FortoGraphy/prism-download-manager/blob/main/LICENSE
download: https://github.com/FortoGraphy/prism-download-manager/releases
arch: both
macos: "11"
notarized: false
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/FortoGraphy/prism-download-manager
  - https://github.com/FortoGraphy/prism-download-manager/blob/main/LICENSE
  - https://github.com/FortoGraphy/prism-download-manager/releases
  - https://prismdl.site/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/FortoGraphy/prism-download-manager/main/app/src-tauri/icons/icon.icns
    credit: "Jan Sechovec and Prism contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When you click a download link in your browser, Prism Download Manager takes over and splits the file across up to 32 parallel connections. When one connection finishes, it takes half of the largest remaining part so the end does not stall. After a crash, sleep, or dropped link, it resumes from disk checkpoints and checks size, ETag, and Last-Modified.

The Mac builds are not code-signed, so Gatekeeper blocks the first launch. You must run `xattr -dr com.apple.quarantine /Applications/Prism.app` once or open it through System Settings under Privacy & Security; releases include `SHA256SUMS.txt` to verify files. As an open-source, MIT-licensed alternative to Internet Download Manager, Prism runs on macOS 11 or later for Apple silicon and Intel, plus Windows and Linux.

It handles HTTP, FTP, HLS and DASH streams, BitTorrent, and magnet links. Video and audio downloads run through yt-dlp and ffmpeg, which Prism installs and updates itself, supporting MP4 up to 8K/HDR, MP3, subtitles, chapters, and SponsorBlock. Queues, schedules, speed limits, per-site proxies, a site grabber, and a clipboard monitor handle batches, and it can sleep or shut down your Mac after downloads finish.

Its browser extension works with Chromium browsers and Firefox and talks only to Prism on your Mac. The developer says it has no ads, no accounts, and no telemetry. Optional Hugging Face tokens for gated models are sent only to Hugging Face, not the file servers.
