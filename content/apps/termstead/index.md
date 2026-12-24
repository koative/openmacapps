---
name: "Termstead"
summary: "Connects over SSH, SFTP, S3, RDP, VNC and Telnet with a session tree, jump hosts and Keychain passwords."
category: "Developer tools"
tags:
  - ssh
  - terminal
  - sftp
alternativeTo:
  - mobaxterm
  - microsoft-remote-desktop
repository: "https://github.com/pkhorenyan/termstead"
website: "https://github.com/pkhorenyan/termstead"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/pkhorenyan/termstead/blob/main/LICENSE"
download: "https://github.com/pkhorenyan/termstead/releases/latest"
macos: "14"
arch: both
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/pkhorenyan/termstead"
  - "https://github.com/pkhorenyan/termstead/blob/main/LICENSE"
  - "https://github.com/pkhorenyan/termstead/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/pkhorenyan/termstead/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_512.png"
    credit: "Termstead contributors"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Organize servers in a color-coded tree, press Return to connect, and open SFTP right beside the shell. Termstead brings MobaXterm's tabbed workflow to a native Mac app. It runs the system OpenSSH, so your agent, SSH config and ProxyJump rules behave as in Terminal. You can split windows into two or four panes, broadcast input to visible panes, save workspaces, run snippets and open a local shell tab.

Beyond SSH and standalone SFTP, tabs handle Telnet, RDP, VNC and S3-compatible storage such as AWS S3 and MinIO. You can chain jump hosts, forward local, remote and SOCKS ports, and monitor live Linux CPU, memory, disk and network load in the status bar. Remote SFTP and S3 files open in Mac apps for editing, while S3 adds versioning, presigned download URLs and anonymous public-bucket access.

Termstead requires macOS 14 Sonoma or later on Apple silicon or Intel, and it is licensed under GPL-3.0. You can install it with Homebrew or the signed, notarized DMG. Passwords, passphrases and S3 secrets stay in the macOS Keychain. It checks for updates once a day and verifies each update against its signing key.
