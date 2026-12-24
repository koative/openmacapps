---
name: "FlyEnv"
summary: "A desktop manager for local development stacks: language runtimes, databases, web servers, local domains and HTTPS."
category: "Developer tools"
tags:
  - development
  - database
  - web
  - cross-platform
alternativeTo:
  - laravel-herd
repository: https://github.com/xpf0000/FlyEnv
website: https://flyenv.com
license: "BSD-3-Clause"
licenseUrl: https://github.com/xpf0000/FlyEnv/blob/master/LICENSE
download: https://flyenv.com/download
arch: both
freeDownload: true
homebrew: "flyenv"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/xpf0000/FlyEnv
  - https://github.com/xpf0000/FlyEnv/blob/master/LICENSE
  - https://flyenv.com/download
  - https://github.com/xpf0000/FlyEnv/releases
  - https://formulae.brew.sh/cask/flyenv
  - https://flyenv.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/xpf0000/FlyEnv/master/build/Icon.icns
    credit: "Pengfei Xu (xpf0000)"
    license: "BSD-3-Clause repository asset; FlyEnv name and logo retained by the developer"
---

Set up local development stacks directly on your Mac without configuring containers for everyday projects. Unlike Laravel Herd, FlyEnv extends beyond PHP and Laravel to manage multiple languages, databases, web servers, and infrastructure services in one desktop app.

- Run PHP, Node.js, Python, Java, Go, Ruby, Rust, .NET, Bun, and Deno, pinning different versions per project.
- Start Nginx, Apache, Caddy, FrankenPHP, or Tomcat alongside databases such as MySQL, MariaDB, PostgreSQL, and MongoDB, plus Redis.
- Assign custom local domains, enable HTTPS certificates through MkCert, and save project dependencies into reusable Startup Groups.
- Connect coding agents through the built-in MCP server to inspect services, sites, configs, and logs, with optional always-allow approvals.
- Add extras such as Kafka, OpenSearch, AI Memory, or frp tunnels through the Plugin Market.

FlyEnv runs on both Apple silicon and Intel Macs, plus Windows and Linux. It is not a drop-in replacement for Docker, so use containers when production parity or strict reproducibility matters.

The core source code uses the BSD-3-Clause license, but installing and updating plugins through the Plugin Market requires an active FlyEnv license. With AI Memory enabled, agents read and write local project memories through MCP only according to their configured tool calls. When upgrading runtimes through Homebrew, you can choose whether to keep old formula versions.
