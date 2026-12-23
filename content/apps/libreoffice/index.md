---
name: "LibreOffice"
summary: "Creates documents, spreadsheets, presentations, and drawings in an open desktop office suite."
category: "Productivity"
tags: ["office", "documents", "spreadsheets"]
alternativeTo:
  - microsoft-office
  - microsoft-word
  - microsoft-excel
  - microsoft-powerpoint
  - microsoft-publisher
  - microsoft-access
  - filemaker
repository: "https://github.com/LibreOffice/core"
website: "https://www.libreoffice.org/"
license: "MPL-2.0"
licenseUrl: "https://github.com/LibreOffice/core/blob/master/COPYING.MPL"
download: "https://www.libreoffice.org/download/"
macos: "11"
arch: both
freeDownload: true
homebrew: "libreoffice"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
screenshots: []
sources: ["https://github.com/LibreOffice/core", "https://github.com/LibreOffice/core/blob/master/COPYING.MPL", "https://github.com/LibreOffice/core/blob/master/README.md", "https://www.libreoffice.org/download/", "https://www.libreoffice.org/licenses/", "https://www.libreoffice.org/get-help/system-requirements/", "https://www.libreoffice.org/download/download-libreoffice/", "https://www.libreoffice.org/discover/libreoffice/", "https://www.libreoffice.org/", "https://help.libreoffice.org/latest/en-US/text/shared/00/00000021.html", "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_user.html", "https://www.libreoffice.org/discover/what-is-opendocument/"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/LibreOffice/core/master/sysui/desktop/icons/hicolor/256x256/apps/main.png", "credit": "The Document Foundation and LibreOffice contributors", "license": "MPL-2.0; upstream project asset, trademarks retained"}]
---

You write documents, build spreadsheets and prepare slide decks in LibreOffice's six modules. Writer handles text, Calc spreadsheets and Impress presentations. Draw covers diagrams and illustrations, Base databases, and Math formulas.

Files load and save in the OpenDocument format by default (.odt, .ods, .odp). LibreOffice also opens Microsoft Office files such as .docx, .xlsx and .pptx, and it can save in Microsoft formats. Microsoft Office covers the same ground of word processing, spreadsheets and presentations. The difference is the default format: LibreOffice starts from OpenDocument.

It runs on macOS 11 or newer with an Intel or Apple silicon processor. There is no universal app. Apple silicon and Intel each get their own disk image.

The Document Foundation and contributors make LibreOffice, which is free to download and use. Its source code is under the Mozilla Public License 2.0.

A few optional features rely on Java. On a Mac they need a full JDK, not just a JRE.
