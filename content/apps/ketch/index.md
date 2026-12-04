---
name: "Ketch"
summary: "Splits downloads across parallel connections and takes web, FTP, WebDAV, torrent and streaming links in one queue."
category: "Internet"
tags:
  - download-manager
  - downloads
  - bittorrent
  - cross-platform
repository: "https://github.com/linroid/Ketch"
website: "https://github.com/linroid/Ketch"
license: "Apache-2.0"
licenseUrl: "https://github.com/linroid/Ketch/blob/main/LICENSE"
download: "https://github.com/linroid/Ketch/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/linroid/Ketch"
  - "https://github.com/linroid/Ketch/blob/main/LICENSE"
  - "https://github.com/linroid/Ketch/releases/tag/v0.10.5"
  - "https://github.com/linroid/Ketch/blob/main/docs/torrent.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/linroid/Ketch/blob/main/art/icon.icns
    credit: Ketch contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ketch downloads files by splitting each one into ranges and fetching them over several connections at once. Paste a link or send it from the browser extension, and the Connections tab draws every connection as a lane with its own speed. You can add or remove connections while the download runs, and a lane that finishes early takes over part of a slower one.

It takes many kinds of link in one queue:

- HTTP and HTTPS, with the page's cookies and referrer when the browser extension hands over the download.
- FTP, FTPS and WebDAV servers such as Nextcloud or a NAS.
- Torrent files and magnet links, with a choice of files and optional seeding.
- HLS and DASH streams, saved as one media file in the quality you pick.
- Metalink files, fetched from every listed mirror and checked against their hashes.

Downloads pause and resume, even after a restart, and Ketch checks that the file on the server has not changed before it continues. Speed limits, connection counts and priorities can be changed per download, and a Slow lane mode leaves room for a video call. You can also pair a phone, a second computer or a headless `ketch server` by QR code and control the downloads on every device from one window.

Ketch has not reached version 1.0. Expect rough edges. The Mac app comes as separate disk images for Apple silicon and Intel, declares macOS 10.13 as its minimum and updates itself from Settings, About. It is ad-hoc signed and not notarized, so macOS asks you to approve it in Privacy & Security the first time. A command-line version and Windows, Linux, Android and iOS builds are released alongside it.
