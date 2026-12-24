---
name: "Koala"
summary: "GUI compiler for Less, Sass and CoffeeScript that recompiles files as they change; its author has stopped maintaining it."
category: "Developer tools"
tags:
  - web-development
  - css
  - cross-platform
repository: "https://github.com/oklai/koala"
website: "https://github.com/oklai/koala"
license: "Apache-2.0"
licenseUrl: "https://github.com/oklai/koala/blob/master/LICENSE"
download: "https://github.com/oklai/koala/releases"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "The author stopped maintenance; the last release, v2.3.0, is from November 2017."
sources:
  - "https://github.com/oklai/koala"
  - "https://github.com/oklai/koala/blob/master/LICENSE"
  - "https://github.com/oklai/koala/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/oklai/koala/releases/download/v2.3.0/Koala.dmg
    credit: Koala contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Compile Less, Sass, Compass and CoffeeScript files without typing commands. Point Koala at a project folder, and it recompiles each file in the background whenever you save a change.

You can set the compiler options for each file, compress the output after compiling, and get a notification when a file has an error.

The author has stopped the project. The README calls Koala outdated and points readers to newer tools from the open-source community. The last release is from November 2017, and it comes with the compilers of that time. Newer Sass features are therefore missing. It makes sense for an old project that still depends on those versions, and not for a new one.

Koala also runs on Windows and Linux. It is built on `node-webkit`, which wraps an old version of Chromium. Open only your own project files in it.

The code refers to the Apache License 2.0. Download the app from the GitHub releases page, because the certificate of the project's website is not valid.
