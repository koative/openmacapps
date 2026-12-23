---
name: "MAiLS"
summary: "Reads and sends IMAP mail on your Mac, flags likely phishing and lets you undo moves and sends."
category: "Internet"
tags: ["email-client", "imap", "privacy", "mcp", "macos"]
alternativeTo: ["apple-mail"]
repository: "https://github.com/starbudweiser/MAiLS"
website: "https://github.com/starbudweiser/MAiLS"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/MAiLS/blob/main/LICENSE"
download: "https://github.com/starbudweiser/MAiLS/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/MAiLS", "https://github.com/starbudweiser/MAiLS/blob/main/LICENSE", "https://github.com/starbudweiser/MAiLS/releases/tag/v1.12.6", "https://github.com/starbudweiser/MAiLS/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/MAiLS/releases/download/v1.12.6/MAiLS-1.12.6-macOS-arm64.zip", "credit": "MAiLS authors", "license": "MIT (MAiLS repository)"}]
icon: ./assets/icon.png
---

MAiLS is where you read and write mail from iCloud, Gmail, Fastmail or another IMAP server. Several accounts share one Inbox, with a color stripe to tell them apart. Outlook and Hotmail accounts are not supported yet.

It can stand in for Apple Mail, and it is more cautious by default: messages open as plain text, and the HTML view runs no JavaScript and loads nothing from the network. Tracking images are never loaded.

Around the message list you also get:

- phishing warnings with the reasons behind them;
- blocked senders and a separate view for advertising;
- snooze, follow-up reminders, scheduled sending and undo;
- other ways to see the same mail, such as one message at a time or a board;
- a signature editor with templates, and PDF export of a message.

Moves wait a few seconds before reaching the server so you can cancel them. Scheduled messages only leave while the app is open. No filter catches every bad message, so an unflagged one still deserves care.

An optional MCP server, off until you enable it, lets an AI agent search and read the folders you choose. It cannot delete or send. A cloud-hosted agent receives whatever it reads.

MAiLS requires macOS 15 on Apple silicon, is notarized, and speaks French, English, Spanish and Italian.
