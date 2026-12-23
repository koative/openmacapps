---
name: "Hyperbox"
summary: "Reads and sends mail from all your accounts in one window, with calendars, offline search and a key for every action."
category: "Internet"
tags:
  - email
  - calendar
  - keyboard-shortcuts
  - mcp
  - cross-platform
alternativeTo:
  - superhuman
  - apple-mail
repository: "https://github.com/daedlock/hyperbox"
website: "https://hyperbox.email"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/daedlock/hyperbox/blob/main/LICENSE"
download: "https://github.com/daedlock/hyperbox/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
homebrew: "daedlock/tap/hyperbox"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/daedlock/hyperbox"
  - "https://github.com/daedlock/hyperbox/blob/main/LICENSE"
  - "https://github.com/daedlock/hyperbox/releases/tag/v0.1.76"
  - "https://hyperbox.email"
  - "https://github.com/daedlock/hyperbox/blob/main/docs/install.md"
  - "https://github.com/daedlock/hyperbox/blob/main/docs/adr/0026-usage-analytics.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/daedlock/hyperbox/releases/download/v0.1.76/Hyperbox-0.1.76-macos-arm64.dmg
    credit: Hyperbox contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Add your mail accounts and Hyperbox puts them in one inbox, each with its own color. Type an address and it finds the servers. Gmail, Outlook, iCloud, Fastmail and any other IMAP or JMAP server work, and Proton Mail connects through its Bridge app.

Every action has a key: E archives, V moves, R replies, Z undoes the last step. Command-K opens a palette with the rest. Changes happen on your Mac first and reach the server later, so reading, writing and searching continue without a connection.

- Google, Microsoft 365 and CalDAV calendars appear beside the mail.
- Booking links let other people pick a free time.
- Messages are drawn without a browser engine, and remote images stay blocked until you allow them.
- A built-in MCP server gives coding agents access to the accounts you choose.

Superhuman is built around the same keyboard routine, but it needs its own account and covers Gmail and Outlook. Hyperbox has no account of its own and keeps mail on your computer. The public booking page is the exception: it runs on the project's server, which reads the calendars you connect.

Anonymous usage data and crash reports go to PostHog's EU cloud by default. Turn off "Send anonymous usage data" in the General settings to stop them.

Hyperbox is young and changes often. Version 0.1.76 comes as separate disk images for Apple silicon and Intel, and needs macOS 15. The app carries the project's own certificate and is not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
