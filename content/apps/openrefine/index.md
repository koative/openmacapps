---
name: "OpenRefine"
summary: "A local data-cleaning tool for exploring messy tables, fixing inconsistencies, transforming columns and reconciling data."
category: "Productivity"
tags:
  - data-analysis
  - research
  - cross-platform
repository: https://github.com/OpenRefine/OpenRefine
website: https://openrefine.org
license: "BSD-3-Clause"
licenseUrl: https://github.com/OpenRefine/OpenRefine/blob/master/LICENSE.txt
download: https://openrefine.org/download
notarized: true
homebrew: "openrefine"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/OpenRefine/OpenRefine
  - https://github.com/OpenRefine/OpenRefine/blob/master/LICENSE.txt
  - https://openrefine.org/download
  - https://openrefine.org/docs/manual/installing
  - https://github.com/OpenRefine/OpenRefine/releases/tag/3.10.1
  - https://openrefine.org/privacy
  - https://openrefine.org/docs/manual/starting
assets:
  - path: ./assets/icon.png
    source: https://github.com/OpenRefine/OpenRefine/blob/master/graphics/icon/openrefine.icns
    credit: "OpenRefine contributors"
    license: "BSD-3-Clause; upstream project asset, trademarks retained"
---

Load a messy CSV, TSV, Excel, ODS, JSON or XML file into OpenRefine and it helps you find what is wrong and fix it in bulk. Facets and filters show which values a column holds, so misspellings and stray variants stand out. Clustering then groups near-identical entries for you to merge.

You can split, join and rewrite columns with expressions, or match names against services such as Wikidata through reconciliation. Every edit is kept in the project history, and your original file is never changed.

It runs as a small web server on your Mac, with the interface in your browser. Safari, Chrome and other WebKit-based browsers work best. Projects and history are stored locally, and basic use needs no internet connection.

Some operations do send data out: fetching URLs into a column, reconciliation, and import from or export to Google Drive, Google Sheets or a database. Check which service you are calling before using them on private records.

The Mac download includes Java, and the 3.10.1 build is notarized. Back up your workspace folder before upgrading, since installed extensions may not carry over to a newer version.
