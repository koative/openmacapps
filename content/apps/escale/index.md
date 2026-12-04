---
name: "Escale"
summary: "Manages SSH sessions with a terminal, SFTP pane, port forwards and multi-host commands, using your system OpenSSH."
category: "Developer tools"
tags:
  - ssh
  - sftp
  - terminal
  - network
alternativeTo:
  - termius
  - mobaxterm
repository: "https://github.com/ATTILA-KRB/escale"
website: "https://www.escalecompany.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/ATTILA-KRB/escale/blob/main/LICENSE"
download: "https://github.com/ATTILA-KRB/escale/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ATTILA-KRB/escale"
  - "https://github.com/ATTILA-KRB/escale/blob/main/LICENSE"
  - "https://github.com/ATTILA-KRB/escale/releases/tag/v1.1.0"
  - "https://www.escalecompany.com"
  - "https://termius.com"
  - "https://mobaxterm.mobatek.net"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ATTILA-KRB/escale/blob/main/web/public/icon-512.png
    credit: Escale contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Escale keeps a library of the servers you connect to and opens each one in a window with a terminal and a file pane side by side. It drives the Mac's own `/usr/bin/ssh` over one shared connection per host, so your `~/.ssh/config`, ProxyJump, agents and FIDO keys work unchanged.

The file pane uses the connection you already have and follows the terminal's current folder. You can drag files to and from Finder, copy between servers and edit a remote file locally.

- Local, remote and SOCKS forwards open on the live connection, and Escale checks the port before calling one active.
- Typing can go to every pane of a tab or a chosen set of hosts, and a command can run on a group in parallel with output and exit codes per host.
- Tabs and split panes reconnect on their own and keep their scrollback.
- A built-in X11 server shows remote graphical apps without XQuartz.
- Telnet, serial ports and VNC are also supported, and sessions import from MobaXterm, PuTTY, Termius or `~/.ssh/config`.

An optional MCP server lets coding agents use the connections you opened, per host and off by default. Passwords are kept in the Keychain.

Termius syncs hosts through its own account, and MobaXterm runs only on Windows. Escale needs no account and keeps everything on the Mac. The notarized Universal build needs macOS 15 or later, and the interface is in English and French.
