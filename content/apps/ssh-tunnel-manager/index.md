---
name: 'SSH Tunnel Manager'
summary: "Saves SSH port forwards in the menu bar and switches them on and off with a click."
category: 'Developer tools'
tags:
  - ssh
  - tunneling
  - menu-bar
  - network
repository: https://github.com/0fuz/ssh-tunnel-manager
website: https://github.com/0fuz/ssh-tunnel-manager
license: 'MIT'
licenseUrl: https://github.com/0fuz/ssh-tunnel-manager/blob/main/LICENSE
download: https://github.com/0fuz/ssh-tunnel-manager/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/0fuz/ssh-tunnel-manager
  - https://github.com/0fuz/ssh-tunnel-manager/blob/main/LICENSE
  - https://github.com/0fuz/ssh-tunnel-manager/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/0fuz/ssh-tunnel-manager/main/SSHTunnelManager/SSHTunnelManager/Assets.xcassets/AppIcon.appiconset/icon_1024.png
    credit: '0fuz and SSH Tunnel Manager contributors'
    license: 'MIT repository asset; project name and icon retained by the author'
---

Instead of retyping `ssh -L` commands or forgetting which forwards died during sleep, you save each SSH tunnel once and toggle it from the menu bar. One connection can carry multiple local, remote, and SOCKS dynamic forwards, reuse host aliases from `~/.ssh/config`, and route logins through multi-hop jump hosts.

Group tunnels with dividers to switch several at once, turn on launch at login, and auto-connect chosen tunnels on startup. The app uses your Mac's system `ssh` binary and saves settings in `~/Library/Application Support/SSHTunnelManager/tunnels.json`. Each tunnel exposes timeouts, keepalives, compression, brief-drop survival, and extra `ssh` flags.

Dropped tunnels reconnect automatically. Alerts for connects and unexpected drops can play a sound (on by default) or show a notification (off by default). Failures display the cause, such as authentication, refused connection, unreachable host, DNS, changed host key, or a port already in use. Settings flag duplicate local ports while you type.

Because releases are not notarized, macOS warns on first launch until you approve the app in System Settings or clear the quarantine flag. Building from source needs Xcode 15 or later and macOS 14 or later. An optional per-tunnel setting skips host-key verification; it is off by default and insecure.
