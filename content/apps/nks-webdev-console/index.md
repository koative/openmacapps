---
name: "NKS WebDev Console"
summary: "Runs Apache, PHP, MySQL and other web services on the Mac, with a PHP version and certificate per site."
category: "Developer tools"
tags:
  - development
  - web
  - database
  - mcp
  - network
alternativeTo:
  - laravel-herd
repository: "https://github.com/nks-hub/webdev-console"
website: "https://nks-hub.cz/reference/repo-webdev-console"
license: "MIT"
licenseUrl: "https://github.com/nks-hub/webdev-console/blob/main/LICENSE"
download: "https://github.com/nks-hub/webdev-console/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/nks-hub/webdev-console"
  - "https://github.com/nks-hub/webdev-console/blob/main/LICENSE"
  - "https://github.com/nks-hub/webdev-console/releases/tag/v0.5.11"
  - "https://nks-hub.cz/reference/repo-webdev-console"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nks-hub/webdev-console/blob/main/src/frontend/build/icon.icns
    credit: NKS WebDev Console contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NKS WebDev Console sets up a local web server for the sites you build. Each site gets its own address, folder, PHP version and settings, and mkcert signs a certificate so it opens over HTTPS. Services are started and stopped from one window.

- Apache or Caddy serves the pages. MySQL, MariaDB and Redis hold the data, and Mailpit catches outgoing mail.
- PHP limits, Xdebug, OPcache and extensions can differ from site to site.
- Cloudflare tunnels make a local site reachable from outside, together with their DNS records.
- An importer reads MAMP PRO's settings and recreates its hosts, certificates and databases.
- The `wdc` command and an MCP server with 72 tools do the same work from Terminal or an AI agent.

Laravel Herd is built around PHP with nginx and serves a folder of projects with little setup. This console suits sites that rely on Apache, and it runs on Windows and Linux as well.

It edits the hosts file and adds a local certificate authority, so it asks for administrator rights along the way. An agent connected through MCP can change sites and databases. Those calls are logged in the app, but keep backups. Versions of PHP, Apache and the databases are downloaded from the project's own catalog when you pick them.

Version 0.5.11 takes about 570 MB once installed and needs an Apple silicon Mac with macOS 14 or later. It is signed with a Developer ID but not notarized, so macOS asks you to approve the first launch in Privacy & Security.
