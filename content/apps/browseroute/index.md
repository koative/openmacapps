---
name: "Browseroute"
summary: "Default-browser router that opens each clicked web link in a chosen browser, using host and path rules."
category: "Utilities"
tags:
  - browser
  - links
  - menu-bar
  - routing
repository: "https://github.com/TerrifiedBug/browseroute"
website: "https://browseroute.terrifiedbug.com"
license: "MIT"
licenseUrl: "https://github.com/TerrifiedBug/browseroute/blob/main/LICENSE"
download: "https://github.com/TerrifiedBug/browseroute/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/TerrifiedBug/browseroute"
  - "https://github.com/TerrifiedBug/browseroute/blob/main/LICENSE"
  - "https://github.com/TerrifiedBug/browseroute/releases"
  - "https://browseroute.terrifiedbug.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/TerrifiedBug/browseroute/releases/download/v0.2.0/Browseroute-0.2.0.zip
    credit: Browseroute contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Set Browseroute as your default web browser to send every http and https link to the browser you assign. You edit browsers and rules inside the menu bar popover, and a Routing switch pauses matching so every link goes to your Default catch-all browser.

Rules run top to bottom and are case-insensitive. A pattern can match a domain and its subdomains, a host glob such as `*.corp.com`, or a host and path prefix. Outlook SafeLinks are unwrapped before matching runs. When you open several links or files at once, Browseroute groups them by destination and preserves arrival order.

Unmatched links, local files, and other URL schemes go to the Default catch-all browser, or the first listed browser, or Safari if the list is empty. Browseroute also appears under Open With in Finder for common web, text, image, and PDF files. If a target browser fails or goes missing, a notification alerts you and the item falls back to the Default browser.

You need macOS 14 or later, and builds are Developer ID signed and notarized by Apple. Run the app from `/Applications` so default-browser registration works, and enable Launch at Login to avoid cold starts on each click. Zip installs check for updates from Settings, while Homebrew cask installs update through Homebrew. Building from source needs Swift 6.2.
