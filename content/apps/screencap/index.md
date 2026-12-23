---
name: "Screencap"
summary: "Records what was on your screen during the day, so you can search it later and return to the windows you left."
category: "Productivity"
tags:
  - menu-bar
  - time-tracking
  - search
  - screenshots
  - ocr
  - mcp
  - history
repository: "https://github.com/yahorbarkouski/screencap"
website: "https://screencaping.com"
license: "MIT"
licenseUrl: "https://github.com/yahorbarkouski/screencap/blob/main/LICENSE"
download: "https://github.com/yahorbarkouski/screencap/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/yahorbarkouski/screencap"
  - "https://github.com/yahorbarkouski/screencap/blob/main/LICENSE"
  - "https://github.com/yahorbarkouski/screencap/releases/tag/v2.3.0"
  - "https://screencaping.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yahorbarkouski/screencap/releases/download/v2.3.0/Screencap-2.3.0.dmg
    credit: Screencap contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Screencap takes a screenshot whenever your screen settles, reads the text in it on your Mac, and lets you search everything you saw. Press Option-Command-S, type a word from a page or document, and the matching moment opens with that word marked.

With an OpenRouter key, it also groups the day into threads: the pieces of work you keep coming back to. You can view them as a strip of the day, as columns on a timeline, or on a canvas where longer work takes more room. Option-Space brings a thread back by raising its windows, browser pages and Claude Code session.

The key matters for both function and privacy. Without one, capture and search still work, but nothing is sorted into threads. With one, screen text and some screenshots go to AI models through OpenRouter, which bills your account. A text-only mode keeps the images on your Mac.

What it stores is sensitive by nature:

- Screenshots and text sit in your Library folder. Screencap does not encrypt them itself, so it relies on FileVault.
- Password managers, password fields and apps you exclude are never captured.
- Private windows are skipped in Chrome, Brave, Firefox, Arc, Dia and English-language Safari, but not in Edge, Vivaldi or Opera.
- Coding agents can search the history through MCP once you turn that on.

Screencap needs the Screen Recording permission, and macOS asks separately before it controls a browser. Version 2.3.0 runs on Apple silicon with macOS 26 or later and is notarized by Apple.
