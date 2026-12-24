---
name: "Netcatty"
summary: "An SSH workspace that keeps a vault of hosts, opens sessions in tabs and split panes, and browses servers over SFTP."
category: "Developer tools"
tags:
  - ssh
  - sftp
  - terminal
  - terminal-emulator
  - serial
  - cross-platform
alternativeTo:
  - termius
  - putty
  - mobaxterm
  - winscp
repository: https://github.com/binaricat/Netcatty
website: https://netcatty.app
license: "GPL-3.0"
licenseUrl: https://github.com/binaricat/Netcatty/blob/main/LICENSE
download: https://github.com/binaricat/Netcatty/releases/latest
arch: both
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/binaricat/Netcatty
  - https://github.com/binaricat/Netcatty/blob/main/LICENSE
  - https://github.com/binaricat/Netcatty/releases/latest
  - https://github.com/binaricat/Netcatty/releases
  - https://termius.com/pricing
  - https://github.com/binaricat/Netcatty/blob/main/README.md
  - https://github.com/binaricat/Netcatty/blob/main/PRIVACY.md
assets:
  - path: ./assets/icon.png
    source: https://github.com/binaricat/Netcatty/blob/main/build/icon.icns
    credit: "Netcatty contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Netcatty keeps your servers in a searchable vault and opens each connection in a tab or split pane. Browse hosts as a grid, list or tree. Besides SSH, it handles Telnet, Mosh, serial ports and local shells.

The SFTP browser has two panes, drag-and-drop transfers and a built-in editor for quick changes. It can pack a folder into a single stream for download, or compress files on the server if the right tools are installed there. The terminal also draws inline images sent by remote programs.

Catty Agent, the built-in assistant, inspects servers and runs commands from a chat, including across several hosts. It needs an AI provider, and prompts plus selected terminal context may be sent there. A plugin system adds tools such as a database client, but the project calls it and its official plugins unstable for now.

According to its privacy policy, Netcatty has no central account, analytics or crash reporting. Cloud sync is optional. It encrypts the vault on your Mac and stores it in a GitHub Gist, Google Drive, OneDrive, WebDAV or S3-compatible storage that you pick.

That differs from Termius, which lists sync between mobile and desktop as part of its paid plan. Netcatty has separate downloads for Apple silicon and Intel Macs.
