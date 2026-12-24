---
name: "Apache OpenOffice"
summary: "A long-running office suite with a word processor, spreadsheet, presentations, drawing, database and formula editor."
category: "Productivity"
tags:
  - office
  - documents
  - spreadsheets
  - presentations
  - cross-platform
alternativeTo:
  - microsoft-office
  - microsoft-word
  - microsoft-excel
  - microsoft-powerpoint
  - microsoft-access
  - filemaker
repository: https://github.com/apache/openoffice
website: https://www.openoffice.org
license: "Apache-2.0"
licenseUrl: https://github.com/apache/openoffice/blob/trunk/LICENSE
download: https://www.openoffice.org/download/
macos: "10.7"
arch: intel
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://formulae.brew.sh/cask/openoffice
  - https://github.com/apache/openoffice
  - https://github.com/apache/openoffice/blob/trunk/LICENSE
  - https://www.openoffice.org/download/
  - https://openoffice.apache.org/blog/announcing-apache-openoffice-4-1-17.html
  - https://www.openoffice.org/dev_docs/source/sys_reqs_aoo41.html
  - https://www.openoffice.org/product/writer.html
  - https://www.openoffice.org/product/index.html
  - https://www.openoffice.org/download/common/java.html
  - https://cwiki.apache.org/confluence/display/OOOUSERS/AOO+4.1.17+Release+Notes
  - https://wiki.openoffice.org/wiki/Documentation/OOo3_User_Guides/Getting_Started/File_formats
  - https://github.com/apache/openoffice/blob/trunk/main/filter/source/config/fragments/filters/MS_Word_2007_XML.xcu
  - https://www.openoffice.org/download/globalvars.js
assets:
  - path: ./assets/icon.png
    source: https://github.com/apache/openoffice/blob/trunk/main/sysui/desktop/icons/main.icns
    credit: "The Apache Software Foundation"
    license: "Apache-2.0 code license; OpenOffice and the seagull logo are registered trademarks of The Apache Software Foundation"
---

Write letters and reports, work through spreadsheets and build slide decks in Apache OpenOffice, saving your files in OpenDocument formats. One download holds six parts:

- Writer handles documents, with tables of contents, indexes, mail merge and PDF export.
- Calc is the spreadsheet.
- Impress makes presentations.
- Draw covers diagrams and simple 3D illustrations.
- Base creates and edits databases, forms, queries and reports.
- Math builds formulas, either graphically or by typing them.

Coming from Microsoft Office, the difference to plan around is saving. OpenOffice opens .docx, .xlsx and .pptx files, but it cannot write Word's .docx format. Send Word users a .doc copy instead.

Java is optional for Writer, Calc and Impress. Base relies on it completely, as do some wizards and accessibility features. The 4.1.17 release notes warn that Java 7 and 8 are only detected on macOS if Apple's legacy Java 6 is also installed.

The Mac build is for Intel processors, so Apple silicon Macs run it through Rosetta 2. The system requirements list macOS 10.7 or later. Version 4.1.17, from October 2026, is a security and bug-fix release on the long-running 4.1 line. Homebrew disabled its OpenOffice cask in September 2026 because the previous version failed Apple's Gatekeeper check, so macOS may block the first launch.
