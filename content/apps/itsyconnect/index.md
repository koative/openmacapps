---
name: "Itsyconnect"
summary: "A local desktop client for App Store Connect listings, TestFlight builds, customer reviews and analytics."
category: "Developer tools"
tags:
  - development
  - publishing
  - local-first
  - self-hosted
repository: https://github.com/nickustinov/itsyconnect-macos
website: https://itsyconnect.com
license: MIT
licenseUrl: https://github.com/nickustinov/itsyconnect-macos/blob/main/LICENSE
download: https://github.com/nickustinov/itsyconnect-macos/releases
macos: "11"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/nickustinov/itsyconnect-macos
  - https://github.com/nickustinov/itsyconnect-macos/blob/main/LICENSE
  - https://github.com/nickustinov/itsyconnect-macos/releases
  - https://itsyconnect.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/nickustinov/itsyconnect-macos/main/public/icon.png
    credit: "Nick Ustinov"
    license: "MIT repository asset; Itsyconnect name and icon retained by the author"
---

Update App Store Connect listings across every locale from one desktop window instead of Apple's web portal. You edit names, subtitles, descriptions, keywords, and release notes, then pick a build and release method with optional phased rollout. You also manage TestFlight groups and testers. You can upload screenshots and inspect analytics.

Turn on diff mode to hold edits locally until you review the before-and-after changes and push them together. The keyword view checks character budgets per locale and spots duplicates across names, subtitles, and keywords. You can filter customer reviews by rating, territory, or response status and reply directly.

- Translate fields and draft replies using your own API key from Anthropic, OpenAI, Google, xAI, Mistral, or DeepSeek; screenshot translation uses Gemini 3 Pro Image.
- Connect an optional Model Context Protocol server so coding tools can update listings while respecting diff mode.
- Run the same app as a self-hosted Docker web dashboard backed by a persistent SQLite volume.
- Handle App Store nominations from the same window.

The developer says there is no cloud service, no extra account, and no telemetry. Data lives in one local SQLite file, with credentials encrypted via AES-256-GCM and the master key in the macOS Keychain. The app is signed and notarized. It needs macOS 11 or later and updates automatically, while building the DMG from source requires macOS 26 and Xcode 26 or later.
