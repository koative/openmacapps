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

Point Koala at a project's Less, Sass, Compass, CoffeeScript, or Dust files, and it recompiles them in the background whenever they change. You can set compilation options per file, compress output automatically after compilation, and receive notifications when an error occurs.

The author stopped maintaining Koala, calling it outdated and noting that better alternatives exist in the open-source community. The last release shipped in November 2017 with bundled tools from that era, including Sass, CoffeeScript, and PostCSS, and the repository received its last push in March 2022. The repository is not archived on GitHub, and the author invited anyone continuing maintenance to create a new project.

Koala runs on macOS, Windows, and Linux and is built on `node-webkit`, which wraps Chromium and Node.js. Running it from source on macOS requires running `./install.sh` and copying prebuilt `node-webkit.app` binaries into place, relying on the system Ruby. Its code is licensed under Apache 2.0.
