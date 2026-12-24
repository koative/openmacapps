---
name: "Browser Cookie Bridge"
summary: "Moves signed-in browser sessions from Chromium browsers into ChatGPT Codex on your Mac; cloud upload is opt-in."
category: "Utilities"
tags:
  - browser
  - privacy
  - automation
repository: "https://github.com/apoorvdarshan/browser-cookie-bridge"
website: "https://cookiebridge.apoorvdarshan.com"
license: "MIT"
licenseUrl: "https://github.com/apoorvdarshan/browser-cookie-bridge/blob/main/LICENSE"
download: "https://github.com/apoorvdarshan/browser-cookie-bridge/releases/latest"
macos: "13.5"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/apoorvdarshan/browser-cookie-bridge"
  - "https://github.com/apoorvdarshan/browser-cookie-bridge/blob/main/LICENSE"
  - "https://github.com/apoorvdarshan/browser-cookie-bridge/releases"
  - "https://cookiebridge.apoorvdarshan.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/apoorvdarshan/browser-cookie-bridge/main/macos-app/Resources/AppIcon.png"
    credit: "Apoorv Darshan"
    license: "MIT; upstream app icon, trademarks retained"
---

Move signed-in sessions from Brave, Chrome, Edge, Arc, Vivaldi, Opera, or Perplexity Comet into ChatGPT Codex, another Chromium browser, or Cursor on your Mac. The app also supports Brave Beta as a separate channel and runs from the menu bar once you close its window.

Local transfers skip accounts, analytics, and remote relays. Passwords, bookmarks, autofill, payments, and iCloud Keychain are never read. You can run transfers manually, at login, or on a daily schedule, and the destination browser's database is backed up before edits with rollback if replacement fails.

- Browser-to-browser transfers encrypt payloads with AES-256-GCM before hitting the local relay, using unpacked extensions on Chromium 130 or newer, with a Preview mode.
- ChatGPT Codex receives cookies by default plus optional history URLs and full site data; Cursor import is experimental and accepts cookies only.
- Grok Bot export writes a manual `.bcbx` file containing encrypted cookies and an embedded decryption key, so treat the file as credentials.
- Optional Browserless Cloud uploads run only after you select that destination and confirm, sending cookies, local storage, and IndexedDB to your own account.

Browser Cookie Bridge requires macOS 13.5 or later on Apple silicon or Intel. Node.js 24 or later and Xcode Command Line Tools are needed only if installing from npm or source. Reading Brave cookies can require Full Disk Access, and some sites may still ask you to sign in again. Releases are signed with a Developer ID and notarized.
