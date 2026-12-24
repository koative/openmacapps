---
name: "Kindle Comic Converter"
summary: "Converts comics and manga into e-reader files sized for Kindle, Kobo, reMarkable and other e-ink devices."
category: "Utilities"
tags:
  - comics
  - ebooks
  - conversion
  - cross-platform
repository: https://github.com/ciromattia/kcc
website: https://github.com/ciromattia/kcc
license: "ISC"
licenseUrl: https://github.com/ciromattia/kcc/blob/master/LICENSE.txt
download: https://github.com/ciromattia/kcc/releases/latest
macos: "10.14"
arch: both
homebrew: "kindle-comic-converter"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ciromattia/kcc
  - https://github.com/ciromattia/kcc/blob/master/LICENSE.txt
  - https://github.com/ciromattia/kcc/releases
  - https://github.com/ciromattia/kcc/wiki/Installation
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ciromattia/kcc/master/icons/comic2ebook.icns
    credit: "KCC contributors"
    license: "ISC; upstream project asset, trademarks retained"
---

Drop a comic archive, image folder, or PDF into Kindle Comic Converter to fit manga or comics to an e-ink screen, targeting Kindle, Kobo, and reMarkable readers. Kindle Comic Converter resizes pages to the device's resolution without adding extra margins.

- Reads PNG, JPG, GIF, or WebP folders, PDFs, and CBZ, CBR, CB7, ZIP, RAR, or 7Z archives.
- Outputs dual MOBI/AZW3, EPUB, Kobo KEPUB, CBZ, PDF, or image folders.
- Fixes faded black levels and reduces the rainbow effect on Kaleido 3 color screens.
- Detects two-page spreads for splitting or rotating.
- Separate `c2e` and `c2p` command-line executables are published for Windows.

Creating MOBI files requires Amazon's Kindle Previewer so KCC can locate `kindlegen`. Optional 7-Zip speeds up conversions and is listed as needed for CBZ, ZIP, CBR, RAR, CB7, and 7Z archives. Separate code-signed disk images support Apple silicon Macs (M1 or later) and Intel Macs on macOS 10.14 or later.

Copy finished files directly over USB. Editing finished files in Calibre breaks fixed layout and page numbers. Export PDF instead of MOBI for Kindle Scribe 2025 to avoid blank pages. On macOS, connecting 2022 or newer Kindles may require OpenMTP or Amazon's USB File Transfer app, which needs no login.
