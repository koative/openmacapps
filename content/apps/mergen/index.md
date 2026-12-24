---
name: "Mergen"
summary: "Checks a Mac against the CIS Apple macOS 26 Tahoe benchmark and can apply selected fixes."
category: "Privacy & security"
tags:
  - security
  - privacy
  - homebrew
repository: "https://github.com/sametsazak/mergen"
website: "https://github.com/sametsazak/mergen"
license: "MIT"
licenseUrl: "https://github.com/sametsazak/mergen/blob/main/LICENSE"
download: "https://github.com/sametsazak/mergen/releases/latest"
macos: "13.5"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sametsazak/mergen"
  - "https://github.com/sametsazak/mergen/blob/main/LICENSE"
  - "https://github.com/sametsazak/mergen/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/sametsazak/mergen/releases/download/v2.3/Mergen-2.3.dmg"
    credit: "Samet Sazak"
    license: "MIT; upstream app icon, trademarks retained"
---

Run a security audit on your Mac against the CIS Apple macOS 26 Tahoe Benchmark without writing shell scripts. Mergen checks software updates, the firewall, sharing services, authentication, encryption, and Apple Intelligence privacy settings in a two-pane SwiftUI window, with a 15-second timeout per check.

- Fixes run silently for user-level settings, batch admin changes into one macOS password prompt, and re-check each result afterward.
- Filters, sorting, and search help you isolate failing or high-severity controls in the live results list.
- Standalone HTML and JSON exports are included; JSON stores each check's CIS ID, status, severity, and remediation, while daily logs save to `~/Library/Logs/mergen/`.
- A Go CLI (`mergen-cli`) mirrors the checks with a keyboard menu, dry-run previews, JSON output, and CI exit codes.

The author notes that the updated code used AI assistance and may still have rough edges, so inspect proposed changes before applying them. Every fix command lives in `FixCommands.swift`. The app requires macOS 13.5 or later, and building the CLI from source needs Go 1.21+.

Mergen makes no network calls and uses no third-party dependencies. Admin passwords stay inside macOS's standard authentication dialog and are never stored, logged, or transmitted. You can install either tool via Homebrew from the project tap. The download is signed and notarized by Apple.
