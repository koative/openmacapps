---
name: "Browserly"
summary: "Sends each clicked link to the browser and profile you choose, based on your own URL rules."
category: "Internet"
tags:
  - browser
  - default-browser
  - url-routing
  - menu-bar
repository: "https://github.com/andyzasl/browserly"
website: "https://github.com/andyzasl/browserly"
license: "MIT"
licenseUrl: "https://github.com/andyzasl/browserly/blob/main/LICENSE"
download: "https://github.com/andyzasl/browserly/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/andyzasl/browserly"
  - "https://github.com/andyzasl/browserly/blob/main/LICENSE"
  - "https://github.com/andyzasl/browserly/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/andyzasl/browserly/main/Sources/Browserly/Resources/AppIcon.icns"
    credit: "Andrei Zaslavskii"
    license: "MIT; upstream app icon, trademarks retained"
---

Click a link in Slack or Mail, and Browserly sends it to the browser and profile you picked. It registers as your default browser, lives in the menu bar without a Dock icon, and matches macOS appearance changes.

You configure routing in a JSON file at `~/Library/Application Support/Browserly/config.json`. From a source checkout, you can test a rule before changing your default browser by passing a URL to `swift run Browserly`.

- Domain rules match a hostname, while regex rules match any part of the full URL.
- Source app rules route links based on the bundle ID of the app that opened them.
- Redirect wrappers from Teams, Outlook, Proofpoint, and Slack are decoded before routing runs.
- Rules can target a specific Chrome, Edge, or Brave profile or open links in a private window.

Browserly runs on macOS 14 or later as a universal binary for Apple silicon and Intel Macs. Building from source requires Swift 5.9 or later. It shows update notifications when a new version is released on GitHub. Because the release is not notarized, macOS blocks the first launch until you run `xattr -d -r com.apple.quarantine /Applications/Browserly.app` or build it yourself.
