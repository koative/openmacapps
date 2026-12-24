---
name: "Blink"
summary: "A menu bar helper that lists running local dev servers and booted iOS simulators, with one-click restarts."
category: "Developer tools"
tags:
  - menu-bar
  - processes
  - developer-utilities
  - monitoring
repository: https://github.com/megootronic/Blink
website: https://mo.software/apps
license: "MIT"
licenseUrl: https://github.com/megootronic/Blink/blob/main/LICENSE
download: https://github.com/megootronic/Blink/releases/latest
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/megootronic/Blink
  - https://github.com/megootronic/Blink/blob/main/LICENSE
  - https://github.com/megootronic/Blink/releases/latest
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/megootronic/Blink/main/Blink/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "mo.software (Blink)"
    license: "MIT; upstream project asset, trademarks retained"
---

Click a row in the menu bar to jump to a local dev server in your browser, or restart it without finding its terminal. Every few seconds, Blink scans listening TCP ports with `lsof` and lists each server's port, detected framework, and project name from `package.json`, `Cargo.toml`, or the folder name. It recognizes frameworks including Next.js, Vite, Nuxt, Remix, Astro, Django, Flask, and Rails.

You can stop one server, stop a whole section, or restart in one click. Because tools like Next.js and npm rewrite their launch arguments, Blink reads the real arguments and binary from the kernel and walks up parent processes inside that project folder. When a restart fails, the row explains why and puts the full output one click from your clipboard.

Using `xcrun simctl`, Blink also lists booted iOS simulators with their device name, runtime, and running app so you can relaunch the app without switching back to Xcode. It supports starting at login. Blink requires macOS 14 or later, runs no background daemons, needs no extra permissions, and makes no network requests, including update checks. Watch the GitHub repository releases to hear about new versions.
