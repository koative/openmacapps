---
name: "Notra"
summary: "Stores Markdown notes as local TextBundle documents with their attachments."
category: "Writing"
tags:
  - notes
  - markdown
  - note-taking
alternativeTo:
  - bear
repository: "https://github.com/akopulko/notra"
website: "https://github.com/akopulko/notra"
license: "MIT"
licenseUrl: "https://github.com/akopulko/notra/blob/master/LICENSE"
download: "https://github.com/akopulko/notra/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/akopulko/notra"
  - "https://github.com/akopulko/notra/blob/master/LICENSE"
  - "https://github.com/akopulko/notra/releases/latest"
  - "https://apps.apple.com/app/notra-markdown-notes/id6809414279"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/akopulko/notra/releases/download/v1.5/Notra-v1.5-macOS-arm64.zip"
    credit: "Konstantin Akopov (Notra)"
    license: "MIT; upstream app icon, trademarks retained"
---

Write and organize Markdown notes inside local TextBundle packages that keep each note together with its attachments and `assets` folder. You can format inline code, code blocks, link labels, image descriptions, and attachment labels directly in the editor. If you are weighing Bear as an option, Notra is open source under the MIT license and keeps every note as a `.textbundle` document on disk. The free GitHub build has no note limit or time limit.

The free GitHub download runs only on Apple silicon Macs (M1 or later) with macOS 26 or later, and Intel Macs are not supported. It is signed with an Apple Development certificate and is not notarized, so macOS may block the first launch. Verify the ZIP against `SHA256SUMS.txt`, then approve it per app under System Settings, Privacy & Security, Open Anyway, rather than turning off Gatekeeper. Managed Macs may block that exception.

Updates for the GitHub build are manual downloads from Releases. A separate App Store edition, sold as a one-time purchase without a subscription, covers Mac, iPhone, and iPad and adds iCloud sync. The two editions keep separate sandbox libraries so notes do not move automatically, and v1.6 warns not to keep both installed side by side because they share a bundle identifier. To transfer notes, quit both apps, back up your libraries, and copy complete `.textbundle` packages so attachments stay intact.

The GitHub build stores notes locally only, with no iCloud sync. Developers building from source can enable optional iCloud support with their own signing credentials.
