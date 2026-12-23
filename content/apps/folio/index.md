---
name: "Folio"
summary: "Shows two folders side by side in one window, with filtered search, a Shelf for gathering files and ZIPs you browse like folders."
category: "Utilities"
tags:
  - file-manager
  - dual-pane
  - finder-alternative
  - tabs
  - ftp
alternativeTo:
  - forklift
  - total-commander
  - finder
repository: "https://github.com/HapochkaV/Folio"
website: "https://github.com/HapochkaV/Folio"
license: "AGPL-3.0"
licenseUrl: "https://github.com/HapochkaV/Folio/blob/0.1.2/LICENSE"
download: "https://github.com/HapochkaV/Folio/releases/latest"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-22"
verified: "2026-12-22"
sources:
  - "https://github.com/HapochkaV/Folio"
  - "https://github.com/HapochkaV/Folio/blob/0.1.2/LICENSE"
  - "https://github.com/HapochkaV/Folio/blob/0.1.2/NOTICE"
  - "https://github.com/HapochkaV/Folio/releases/tag/0.1.2"
  - "https://github.com/Koimsurai/Arke"
  - "https://github.com/koative/openmacapps/issues/146"
screenshots:
  - src: ./assets/screenshot.png
    alt: "Folio with two panes side by side, image thumbnails on the left and a file list on the right, under a sidebar of favorites and drives."
    source: https://github.com/HapochkaV/Folio/blob/83fadd6d9dff78f095aeb3fc0cbb02246f6bd12a/docs/images/folio/panes-dark.png
    credit: Folio contributors
assets:
  - path: ./assets/screenshot.png
    source: https://github.com/HapochkaV/Folio/blob/83fadd6d9dff78f095aeb3fc0cbb02246f6bd12a/docs/images/folio/panes-dark.png
    credit: Folio contributors
    license: AGPL-3.0
  - path: ./assets/icon.png
    source: https://github.com/HapochkaV/Folio/releases/download/0.1.2/Folio-0.1.2-macOS-arm64.zip
    credit: Folio contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Folio is a file manager that puts two folders next to each other. Drag one tab onto another and they become a pair, each pane with its own view, so you can copy between them without juggling Finder windows. It is a Mac port of Arke, a Windows file explorer by Koimsurai, and it credits Arke in its notice and About window.

Search covers subfolders and takes filters such as `type:`, `size:` and `dm:`, with a preview of the selected result. The Shelf gathers files from different folders so you can copy or move them in one go. There are saved workspaces, a Photos view with a date timeline, ZIP archives you open like folders, batch rename, FTP and WebDAV servers, and swipes for back and forward. In one window it does what people usually buy ForkLift for.

Deleting moves items to the Trash, and permanent deletion always asks first. Deletes on servers and inside archives are always permanent, so Folio asks each time. It sends no analytics, and the update checker is switched off in the released build.

Folio is a few days old and still a preview. Version 0.1.2 notes that drops into other apps are not fully tested and one folder stayed on Loading. The repository has issues turned off. The release is an Apple silicon build, ad hoc signed and not notarized, so macOS blocks the first launch until you allow it in Privacy & Security.
