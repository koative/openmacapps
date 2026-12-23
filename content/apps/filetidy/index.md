---
name: "FileTidy"
summary: "Sorts files and photos into folders by type, resolution, size, date or person, and finds similar photos."
category: "Utilities"
tags:
  - files
  - organization
  - photos
  - duplicate-finder
  - batch-processing
repository: https://github.com/taeStyle/FileTidy
website: https://itchworks.net/en/filetidy
license: "MIT"
licenseUrl: https://github.com/taeStyle/FileTidy/blob/main/LICENSE
download: https://github.com/taeStyle/FileTidy/releases/latest
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/taeStyle/FileTidy
  - https://github.com/taeStyle/FileTidy/blob/main/LICENSE
  - https://github.com/taeStyle/FileTidy/releases/tag/v1.5
  - https://itchworks.net/en/filetidy
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/taeStyle/FileTidy/releases/download/v1.5/FileTidy-1.5.dmg
    credit: FileTidy contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

FileTidy clears up folders where photos, videos and downloads have piled up. You choose the folders and the rules, look at how many files would land in each new folder, and then start.

Files can be split by type, resolution, size, date and person, in any order you like. Settings you use often can be saved, and files that were already sorted can be skipped next time.

- Sorting by person puts photos with the same face into numbered folders, which you can rename.
- Similar Photos groups copies that differ only in size or quality, and suggests keeping the largest.
- Small Photos finds pictures below a size you set.
- Of several identical files, only one is sorted and the others stay where they are.

The app copies by default, so your originals stay put. It never overwrites a file of the same name, and photos you remove go to the Trash. The last operation can be undone, as long as the Trash has not been emptied.

Face sorting compares faces and does not know who anyone is. It stores the face data on your Mac in files you can delete. It also depends on a part of macOS that Apple does not document, so an update could break it. Photos that exist only in iCloud are skipped.

Version 1.5 is for Apple silicon and macOS 14 or later, though the developer has tested it on macOS 27 only. It is self-signed and not notarized, so macOS blocks the first launch until you allow it. The interface is in English and Korean.
