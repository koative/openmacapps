---
name: "Elasticvue"
summary: "A desktop GUI for Elasticsearch clusters: browse indices and shards, search and edit documents, and run REST queries."
category: "Developer tools"
tags:
  - database-client
  - database
  - search
  - cross-platform
repository: https://github.com/cars10/elasticvue
website: https://elasticvue.com
license: "MIT"
licenseUrl: https://github.com/cars10/elasticvue/blob/master/LICENSE
download: https://github.com/cars10/elasticvue/releases
macos: "10.15"
arch: both
homebrew: "elasticvue"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/cars10/elasticvue
  - https://github.com/cars10/elasticvue/blob/master/LICENSE
  - https://github.com/cars10/elasticvue/releases
  - https://elasticvue.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/cars10/elasticvue/master/src-tauri/icons/icon.icns
    credit: "Carsten König and Elasticvue contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

Connect to an Elasticsearch cluster from a single window to inspect cluster health, review node details, and handle day-to-day operations. Elasticvue manages indices, aliases, index templates, shards, rerouting, and recovery alongside cluster tools for allocation, draining nodes, index blocks, and disk watermarks.

You can search, filter, and edit documents directly, or send raw REST queries and keep reusable ones in a saved query library. The same interface handles snapshot repositories, snapshots, snapshot policies, users, and roles.

Elasticsearch 7, 8, and 9 receive full support, while end-of-life versions 1 through 6 get limited support. OpenSearch 1, 2, and 3 work for shared features, though users, roles, and snapshot policies are disabled. Other compatible products are not supported.

The desktop app runs on Apple silicon and Intel Macs via Homebrew or separate DMGs, needs no CORS setup on the server, accepts self-signed SSL certificates, and updates itself. It requires macOS 10.15 or newer and relies on the system webview, so Safari must be at least 15.4. Elasticvue also ships as a browser extension, a hosted web version, a self-hosted build, and a Docker image; only the web, self-hosted, and Docker options need CORS setup.
