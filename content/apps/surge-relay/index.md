---
name: "Surge Relay"
summary: "Manages, converts, and republishes Surge modules from a Mac so other devices subscribe to one fixed URL."
category: "Internet"
tags:
  - proxy
  - network
  - sync
repository: "https://github.com/EEliberto/SurgeRelay-macOS"
website: "https://github.com/EEliberto/SurgeRelay-macOS"
license: "Apache-2.0"
licenseUrl: "https://github.com/EEliberto/SurgeRelay-macOS/blob/main/LICENSE"
download: "https://github.com/EEliberto/SurgeRelay-macOS/releases/latest"
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/EEliberto/SurgeRelay-macOS"
  - "https://github.com/EEliberto/SurgeRelay-macOS/blob/main/LICENSE"
  - "https://github.com/EEliberto/SurgeRelay-macOS/releases/latest"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/EEliberto/SurgeRelay-macOS/main/SurgeRelay/WebResources/app-icon.png"
    credit: "EEliberto and Surge Relay contributors"
    license: "Apache-2.0 repository asset; app name and icon retained by EEliberto and Surge Relay contributors"
---

When you use Surge across Apple devices, Surge Relay collects module sources on one Mac and republishes a fixed URL for each platform.

Surge Relay requires macOS 26 or later on Apple silicon, and its interface and docs are in Chinese. It is unaffiliated with Surge. If macOS blocks the app, the README recommends stripping its quarantine attribute with `sudo xattr` after checking the source.

It reads Surge modules and converts Loon plugins and Quantumult X rewrites locally through the built-in Script Hub engine. You can edit refresh intervals and conversion options, and keep custom edits inside Preview across updates. For airport subscriptions, it writes nodes to separate `.proxies` files beside your Surge config. You can filter nodes by keyword or regex, reorder them, apply name templates, and override proxy properties.

Output syncs through iCloud Drive or a private GitHub repository behind a Cloudflare Worker, with separate modules for iOS, iPadOS, macOS, tvOS, and visionOS. Devices still read published files when the Mac is offline, though upstream refreshes wait. A server Mac can serve a Web UI over Bonjour or Surge Ponte, or connect another Mac as a client. Local agents can use the REST API or MCP with a token, read-only by default.
