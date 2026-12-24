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

Map out branching scenes and link them together to build interactive stories. Twine runs as an Electron desktop app on macOS, Windows, and Linux, or in a browser at twinery.org.

The editor comes with minified story formats maintained in separate repositories. You can also build it yourself from source.

- Harlowe and SugarCube ship as minified story formats pulled from their own repositories.
- Snowman and Paperthin are also bundled as separate story formats.
- Binary packages on the Releases tab cover macOS, Windows, and Linux, and the same app also runs in a browser.
- Building from source uses Node.js commands, and editing documentation separately requires installing mdbook.

Release builds post an autoupdater file to twinery.org for version checks. If a macOS build skips notarization because Apple credentials were omitted, you must right-click the app to open it manually. Running the Electron development build from source can damage your Twine stories folder, so back it up first.
