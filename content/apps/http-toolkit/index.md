---
name: "HTTP Toolkit"
summary: "A debugging proxy and HTTP client for intercepting, inspecting and rewriting traffic from browsers, apps and devices."
category: "Developer tools"
tags:
  - http
  - proxy
  - inspection
  - testing
  - cross-platform
  - api-client
alternativeTo:
  - burp-suite
  - charles-proxy
  - fiddler
repository: https://github.com/httptoolkit/httptoolkit-desktop
website: https://httptoolkit.com
license: "AGPL-3.0"
licenseUrl: https://github.com/httptoolkit/httptoolkit-desktop/blob/main/LICENSE
download: https://github.com/httptoolkit/httptoolkit-desktop/releases
arch: both
freeDownload: true
homebrew: "http-toolkit"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/httptoolkit/httptoolkit-desktop
  - https://github.com/httptoolkit/httptoolkit-desktop/blob/main/LICENSE
  - https://github.com/httptoolkit/httptoolkit-desktop/releases
  - https://formulae.brew.sh/cask/http-toolkit
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/httptoolkit/httptoolkit-desktop/main/src/icons/icon.png
    credit: "HTTP Toolkit"
    license: "AGPL-3.0 repository asset; HTTP Toolkit name and logo retained by the author"
---

Put a debugging proxy between your HTTP or HTTPS traffic and the network to inspect, analyze, and send requests from one desktop window. HTTP Toolkit splits into a Node.js CLI server and a single-page web UI. The Electron desktop build bundles both, starts the server in the background when opened, and stops it when you quit.

You can skip the desktop wrapper entirely by running the server standalone and opening the hosted UI at app.httptoolkit.tech in a browser. Separate Intel and Apple silicon disk images are published on GitHub Releases alongside Windows and Linux builds. Unlike Charles, HTTP Toolkit is open source.

The desktop shell does not auto-update. Instead, the bundled oclif server and the service-worker web UI update themselves independently. Source code uses the AGPL-3.0 license, while official binary downloads also carry a CC BY-ND 4.0 option if you do not need modification or redistribution rights. Report bugs and feature requests on the main httptoolkit/httptoolkit repository rather than the desktop wrapper repo. Automated rewrite rules and some other features belong to a paid Pro tier.
