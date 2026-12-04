---
name: "Cyberdog"
summary: "Browses SSH, FTP, S3 and cloud storage servers in one file explorer, with a terminal, server health and saved scripts."
category: "Internet"
tags:
  - ssh
  - sftp
  - file-transfer
  - terminal
  - cross-platform
alternativeTo: ["transmit", "termius", "winscp"]
repository: "https://github.com/pickywawa/cyberdog"
website: "https://pickywawa.github.io/cyberdog/"
license: "MIT"
licenseUrl: "https://github.com/pickywawa/cyberdog/blob/main/LICENSE"
download: "https://github.com/pickywawa/cyberdog/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "pickywawa/cyberdog/cyberdog"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/pickywawa/cyberdog"
  - "https://github.com/pickywawa/cyberdog/blob/main/LICENSE"
  - "https://github.com/pickywawa/cyberdog/releases/tag/v1.18.0"
  - "https://pickywawa.github.io/cyberdog/"
  - "https://github.com/pickywawa/homebrew-cyberdog/blob/main/Casks/cyberdog.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/pickywawa/cyberdog/blob/main/build/icon.icns
    credit: Cyberdog contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cyberdog opens a remote server as a file browser, with sortable columns, drag and drop, a transfer queue and copy and paste between two servers. Double-click a file to edit it in a built-in code editor, and one click opens an SSH terminal below the browser, already in the folder you are looking at.

The same window speaks SFTP, FTP and FTPS, S3 and compatible stores, Azure Blob and Files, WebDAV, SMB, Dropbox, OneDrive and Google Drive. SSH servers get extra panels:

- a health view with CPU, memory, load, disk alerts, uptime and latency;
- systemd services, cron jobs and timers, live logs and Docker containers;
- PostgreSQL, MySQL and Redis databases, and Kubernetes through the server's `kubectl`;
- quick actions, saved shell scripts that run on one server or on every open one.

Folder sync compares a local folder with the server and shows added, changed and deleted files before copying, or uploads every save as it happens. Bastion hosts reach private servers, and credentials can come from 1Password, Bitwarden, HashiCorp Vault and other secret stores. Imports read existing hosts from Cyberduck, FileZilla, Transmit, WinSCP, PuTTY and your SSH config.

Transmit and Termius each cover half of this: file transfer or SSH sessions. Cyberdog puts both in one free window and adds the server dashboard. Teams that share servers and scripts need a sign-in, while everything else works without an account.

Cyberdog is built on Electron, and the interface comes in 14 languages. Version 1.18.0 needs macOS 13 or later, with separate Apple silicon and Intel downloads that are signed and notarized.
