---
name: "OpenScreens"
summary: "Connects to other Macs over Apple's Screen Sharing, to Windows over Remote Desktop and to Linux over VNC."
category: "Utilities"
tags: ["remote-desktop", "screen-sharing", "vnc", "ssh", "sftp"]
alternativeTo:
  - splashtop
  - chrome-remote-desktop
  - microsoft-remote-desktop
repository: "https://github.com/burakgon/OpenScreens"
website: "https://github.com/burakgon/OpenScreens"
license: "MIT"
licenseUrl: "https://github.com/burakgon/OpenScreens/blob/main/LICENSE"
download: "https://github.com/burakgon/OpenScreens/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/burakgon/OpenScreens"
  - "https://github.com/burakgon/OpenScreens/blob/main/LICENSE"
  - "https://github.com/burakgon/OpenScreens/releases/tag/v1.6.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/burakgon/OpenScreens/releases/download/v1.6.1/OpenScreens-1.6.1.dmg
    credit: OpenScreens contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenScreens opens the screen of another computer in a window on your Mac and lets you work it with your own mouse and keyboard. Turn on Screen Sharing on the Mac you want to reach, pick it from the Nearby list or type its address, and sign in with your account on that Mac.

It speaks a different protocol to each kind of machine:

- Macs get Apple's own Screen Sharing protocol, including High Performance mode with sound, which needs Apple silicon and macOS 14 on the far side.
- Windows Pro, Enterprise and Education PCs are reached over Remote Desktop with nothing installed on them.
- Linux machines, a Raspberry Pi and QEMU virtual machine consoles connect over VNC.
- An SSH tunnel or a Tailscale connection can carry any session, and an SFTP browser moves files on machines that run SSH.

Saved computers sit in a library with groups, tags and search, synced through iCloud. There is no account and no server run by the project between you and the other machine.

Remote Desktop sessions have limits for now. They carry no sound, no second display and no files, and cannot pass through a Remote Desktop Gateway. A connection to a Mac always lands in the session that Mac offers, with no choice between its login window and a user's session.

Apple's Screen Sharing app does the Mac-to-Mac part too, but it has no iPhone or iPad version and does not reach Windows. Microsoft Remote Desktop, now called Windows App, opens Windows machines only. OpenScreens also builds for iPhone and iPad from the same source. The Mac app needs macOS 26 or later and comes as a Universal build, signed and notarized. Its interface is in English and Simplified Chinese.
