---
name: Downloader for GitHub
summary: Safari extension that downloads one folder, or only the files you tick, from a GitHub repository as a ZIP.
category: Developer tools
tags:
  - github
  - safari
  - browser-extension
  - downloads
repository: https://github.com/rsdev-official/downloader-for-github
website: https://www.reliably.software/github-downloader/
license: MIT
licenseUrl: https://github.com/rsdev-official/downloader-for-github/blob/main/LICENSE
download: https://github.com/rsdev-official/downloader-for-github/releases/latest
freeDownload: true
macos: '14'
arch: both
featured: false
added: '2026-12-25'
verified: '2026-12-25'
sources:
  - https://github.com/rsdev-official/downloader-for-github
  - https://github.com/rsdev-official/downloader-for-github/blob/main/README.md
  - https://github.com/rsdev-official/downloader-for-github/blob/main/LICENSE
  - https://github.com/rsdev-official/downloader-for-github/blob/main/SECURITY.md
  - https://github.com/rsdev-official/downloader-for-github/releases/tag/v2.0.0
assets:
  - path: ./assets/folder.webp
    source: https://github.com/rsdev-official/downloader-for-github/blob/main/docs/images/folder.png
    credit: Reliable Solutions
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/rsdev-official/downloader-for-github/blob/main/docs/images/icon.png
    credit: Reliable Solutions
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/folder.webp
    alt: A folder on GitHub with four rows ticked and a green button above the list that reads Download 4.
    source: https://github.com/rsdev-official/downloader-for-github/blob/main/docs/images/folder.png
    credit: Reliable Solutions
icon: ./assets/icon.png
---

GitHub offers a whole repository as a ZIP, but not a single folder of it. This Safari extension adds a Download button to GitHub's own pages. Open a folder and click it, or tick the rows you want first, and they arrive as one ZIP with their folders intact. A single ticked file comes as it is.

Private repositories work through the GitHub sign-in already in Safari, so there is no token to create. Files kept in Git LFS arrive as the real file when you take a folder or tick them. On a repository's front page the button gives you GitHub's own ZIP instead, which usually has pointers in their place.

Failed requests are retried, and you are asked before an incomplete download is saved. One download holds up to 10,000 files or 2 GB. Past that, the extension offers a git command that fetches the same folder. Submodules are left out.

The extension runs only on github.com, asks GitHub alone for the files and collects nothing. The app around it shows the setup steps and opens Safari's settings, where you turn the extension on and allow it on GitHub.

It needs macOS 14 and Safari 17.5 or later, on Apple silicon or Intel. The developer says the download is signed and notarized by Apple. Updates are manual: you download the new version and replace the old one. The first public release came out in December 2026, and because the button sits inside GitHub's pages, a redesign there could break it until an update follows.
