---
name: "Twine"
summary: "A visual tool for writing interactive, branching stories and publishing them as playable HTML files."
category: "Writing"
tags:
  - interactive-fiction
  - writing
  - publishing
  - cross-platform
repository: https://github.com/klembot/twinejs
website: https://twinery.org
license: "GPL-3.0"
licenseUrl: https://github.com/klembot/twinejs/blob/develop/LICENSE
download: https://github.com/klembot/twinejs/releases
homebrew: "twine-app"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/klembot/twinejs
  - https://github.com/klembot/twinejs/blob/develop/LICENSE
  - https://github.com/klembot/twinejs/releases
  - https://twinery.org
assets:
  - path: ./assets/icon.png
    source: https://github.com/klembot/twinejs/blob/develop/icons/app-release.png
    credit: "Twine contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Write interactive fiction and other stories with branches. A story in Twine is a map of passages on a canvas. You link one passage to another, and Twine draws the connections, so the structure stays visible as the story grows. A simple story needs no code at all.

When you want more, the story format you choose adds variables, conditional text, styling and JavaScript. Twine comes with Harlowe, SugarCube, Chapbook and Snowman, each with its own syntax and documentation.

A finished story is published as a single HTML file that runs in any browser. The project states that whatever you make with it is yours to use, commercially or not.

The desktop app is built with Electron and saves each story as a file in a Twine folder on your Mac. Back up that folder from time to time, since the stories exist only there. The same editor also runs in a browser at twinery.org.

Get the Mac app from the releases page on GitHub or through the `twine-app` Homebrew cask. The license is GPL-3.0.
