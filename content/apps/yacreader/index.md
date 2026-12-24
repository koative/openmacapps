---
name: "YACReader"
summary: "A comic book reader and library manager for CBZ and CBR collections, with a server for reading on phones and in browsers."
category: "Media"
tags:
  - comics
  - reader
  - cross-platform
repository: https://github.com/YACReader/yacreader
website: https://www.yacreader.com
license: "GPL-3.0"
licenseUrl: https://github.com/YACReader/yacreader/blob/develop/COPYING.txt
download: https://www.yacreader.com/downloads
arch: both
homebrew: "yacreader"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/YACReader/yacreader
  - https://github.com/YACReader/yacreader/blob/develop/COPYING.txt
  - https://www.yacreader.com/downloads
  - https://github.com/YACReader/yacreader/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/YACReader/yacreader/develop/YACReader/YACReader.icns
    credit: "Luis Ángel San Martín Rodríguez and YACReader contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Read your CBZ and CBR comics in YACReader and keep the collection organized in its companion library. The library has reading lists, labels, smart lists, and search, and you can set a library type: comic, manga, western-manga, web-comic, or yonkoma. While you read, the window title shows the series, volume, number, and title.

The appearance settings mark custom themes that are incompatible, and the theme editor highlights their missing values. The release page offers two Mac DMGs, a Qt6 build and a Qt6 legacy build.

YACReader also includes a server with a WebUI, so you can read on phones and in browsers. The API of that server covers favorites, continue reading, search, ratings, library types, and downloads of the original comic files.

YACReader is written in C++ and Qt and is released under GPL-3.0. It also runs on Windows and Linux.
