---
name: "ProxyAudit"
summary: "Intercepts, replays and fuzzes HTTP and WebSocket traffic for web security testing, with a Claude agent to audit findings."
category: "Privacy & security"
tags:
  - security
  - proxy
  - http
  - network
  - developer-utilities
alternativeTo:
  - burp-suite
  - charles-proxy
  - fiddler
repository: "https://github.com/evilboyajay/proxyaudit"
website: "https://evilboyajay.github.io/proxyaudit/"
license: "MIT"
licenseUrl: "https://github.com/evilboyajay/proxyaudit/blob/main/LICENSE"
download: "https://github.com/evilboyajay/proxyaudit/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/evilboyajay/proxyaudit"
  - "https://github.com/evilboyajay/proxyaudit/blob/main/LICENSE"
  - "https://github.com/evilboyajay/proxyaudit/releases/tag/v0.1.5"
  - "https://portswigger.net/burp"
assets:
  - path: ./assets/icon.png
    source: https://github.com/evilboyajay/proxyaudit/blob/main/build/icon.icns
    credit: ProxyAudit contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ProxyAudit sits between a browser and a website as an intercepting proxy for penetration testing and bug bounty work. Click Start proxy, open the preconfigured browser it launches, and every request lands in a history you can inspect, edit and replay. It is meant for systems you own or have written permission to test. Burp Suite users will recognise the Intercept, Repeater, Intruder and Collaborator names, though here a Claude agent takes the place of Burp's built-in vulnerability scanner.

Its tool set follows the usual web testing workflow.

- Intercept holds requests in flight so you can change the method, path or headers, then forward or drop them.
- Repeater resends edited requests in tabs, and Intruder fuzzes marked positions with several attack modes.
- A site map builds itself from captured traffic, and scope rules filter the history.
- Sequencer measures token randomness, Decoder chains encodings such as Base64 and JWT, and Comparer diffs two responses.
- WebSocket frames are captured live, and history exports to HAR.

The AI side uses the Claude Code CLI or an Anthropic API key. An agent can audit a selected endpoint or every captured JavaScript file for flaws such as IDOR, injection and leaked secrets, map the attack surface from chat, and drive a test browser. JavaScript plugins can hook traffic and call the model too.

A mobile mode exposes the proxy on your local network and serves the CA certificate to a phone. The out-of-band Collaborator feature needs `cloudflared`.

The app is built with Electron and is at version 0.1.5. Separate disk images exist for Apple silicon and Intel. They are not notarized, so the first launch needs Open Anyway in Privacy & Security.
