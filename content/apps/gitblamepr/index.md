---
name: "GitBlamePR"
summary: "Mac app that shows the pull request that last changed each line of a file, with an Xcode source editor extension."
category: "Developer tools"
tags:
  - git
  - github
  - xcode
  - developer-utilities
repository: "https://github.com/maoyama/GitBlamePR"
website: "https://github.com/maoyama/GitBlamePR"
license: "MIT"
licenseUrl: "https://github.com/maoyama/GitBlamePR/blob/master/LICENSE"
download: "https://github.com/maoyama/GitBlamePR/releases"
macos: "10.15"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No release since July 2020 and no commit since August 2020, as checked on 2026-11-06."
icon: "./assets/icon.png"
sources:
  - "https://github.com/maoyama/GitBlamePR"
  - "https://github.com/maoyama/GitBlamePR/blob/master/LICENSE"
  - "https://github.com/maoyama/GitBlamePR/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/maoyama/GitBlamePR/releases/download/v0.7.0/GitBlamePR.app.zip"
    credit: "Makoto Aoyama"
    license: "MIT; app icon from the v0.7.0 release, trademarks retained"
---

When you need to trace a line of code back to its pull request, open the file in GitBlamePR. It displays the pull request that last modified each line.

GitBlamePR is built in SwiftUI and pairs with Xcode. You can jump straight from a file open in Xcode into the app, or launch it from Terminal.

- The bundled Xcode Source Editor extension opens the current Xcode file in GitBlamePR.
- Setting a key binding for the extension command speeds up jumping between Xcode and GitBlamePR.
- The `gitblamepr://{fileFullPath}` URL scheme opens any file by its full path from the command line.
- URL-encoding the path lets you pass filenames with special characters to the `open` command.

The app requires macOS 10.15 Catalina or later and ships as an Intel build. The latest release is from July 2020, though the repository received a push in September 2024 without a newer release. Releases are signed with a Developer ID and notarized. Apple silicon Macs run this Intel app through Rosetta 2.
