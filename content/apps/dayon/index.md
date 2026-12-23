---
name: "Dayon!"
summary: "Lets a helper watch and control another person's computer over the internet, with no router setup on the side being helped."
category: "Utilities"
tags:
  - remote-desktop
  - remote-support
  - cross-platform
alternativeTo:
  - teamviewer
  - anydesk
  - splashtop
  - chrome-remote-desktop
repository: "https://github.com/RetGal/Dayon"
website: "https://retgal.github.io/Dayon/"
license: "GPL-3.0"
licenseUrl: "https://github.com/RetGal/Dayon/blob/master/LICENSE"
download: "https://github.com/RetGal/Dayon/releases/latest"
freeDownload: true
notarized: false
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/RetGal/Dayon"
  - "https://github.com/RetGal/Dayon/blob/master/LICENSE"
  - "https://github.com/RetGal/Dayon/releases/tag/v19.0.2"
  - "https://retgal.github.io/Dayon/index.html"
  - "https://retgal.github.io/Dayon/download.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/RetGal/Dayon/blob/master/resources/dayon.png
    credit: Dayon! contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Dayon! puts one person's screen in a window on another person's computer, so the helper can see the problem and fix it with their own mouse and keyboard. It comes in two halves. The helper runs the Assistant, and the person asking for help runs the Assisted.

The Assisted side dials out to the Assistant, so the person being helped never has to touch a router or firewall. The Assistant can request an access token from a token server and pass it on, and you can point both sides at your own token server instead. When the Assistant cannot be reached directly, the connection reverses itself, and version 18 added STUN lookups with optional TURN relays of your own. Traffic is encrypted with TLS 1.3, and there is no account to create.

During a session the Assistant can:

- switch the picture between bandwidth-saving greyscale and colour
- share all of the remote screens or fit them to the window
- read or set the clipboard on the assisted computer
- pick up an interrupted session where it left off, since version 19

TeamViewer and AnyDesk reach a computer through a fixed device ID. With Dayon!, someone at the other computer has to start the Assisted half and connect each time.

On the Mac, the release page offers separate Assistant and Assisted disk images. Each holds a self-extracting `.command` script that unpacks and starts a Java program, not a signed app bundle, so Gatekeeper blocks the first launch until you allow it. You also need Java 11 or newer installed. The assisted Mac must grant Screen Recording permission in System Settings before its screen can be shared.
