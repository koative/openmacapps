---
name: "Hopp"
summary: "Shares your screen with a teammate for pair programming, with remote control for both sides and a self-hostable backend."
category: "Developer tools"
tags: ["screen-sharing", "remote-control", "collaboration", "self-hosted", "menu-bar"]
repository: "https://github.com/gethopp/hopp"
website: "https://www.gethopp.app"
license: "AGPL-3.0"
licenseUrl: "https://github.com/gethopp/hopp/blob/main/LICENSE.md"
download: "https://github.com/gethopp/hopp/releases/latest"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gethopp/hopp"
  - "https://github.com/gethopp/hopp/blob/main/LICENSE.md"
  - "https://github.com/gethopp/hopp/releases/tag/v1.0.33"
  - "https://www.gethopp.app"
  - "https://docs.gethopp.app/open-source/self-hosting/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gethopp/hopp/releases/download/v1.0.33/hopp_1.0.33_aarch64.dmg
    credit: Hopp contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hopp starts a screen-sharing call with a teammate from the menu bar so the two of you can work on the same code. Click a teammate's name and the session opens, with no meeting link to pass around. Both people get full keyboard and mouse control of the shared screen, and either can draw or type on it to point something out.

The video runs over WebRTC through LiveKit, tuned for low delay rather than for smooth meeting video, so typing and scrolling on the other person's machine keep up. Rooms take up to ten people for mob programming.

The desktop app is free, but it needs a backend to connect people. There are two choices:

- Hopp Cloud, the developers' hosted service, which needs an account and a subscription after a 14-day trial.
- Your own server, started with Docker Compose from the repository, bundling Postgres, Redis, LiveKit and Caddy. No sign-up is needed.

Unlike Tuple, a closed-source pairing app, Hopp publishes its code and its server can run on your own machines. The macOS app is the stable one; a Windows build is in alpha and Linux is planned.

The app is built with Tauri and Rust. Separate Apple silicon and Intel disk images are signed and notarized, and the bundle lists macOS 10.13 as its minimum.
