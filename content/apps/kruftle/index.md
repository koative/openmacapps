---
name: "Kruftle"
summary: "Finds build output across your code projects and frees the space by running each toolchain's own clean command."
category: "Developer tools"
tags:
  - disk-cleaner
  - cleanup
  - storage
  - developer-utilities
  - cross-platform
repository: "https://github.com/dizitart/kruftle"
website: "https://kruftle.dizitart.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/dizitart/kruftle/blob/main/LICENSE"
download: "https://github.com/dizitart/kruftle/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "dizitart/tap/kruftle"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dizitart/kruftle"
  - "https://github.com/dizitart/kruftle/blob/main/LICENSE"
  - "https://github.com/dizitart/kruftle/releases/tag/v0.2.14"
  - "https://kruftle.dizitart.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dizitart/kruftle/releases/download/v0.2.14/Kruftle-0.2.14-macos.zip
    credit: Kruftle contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kruftle scans a folder of code projects, works out what each one is built with, and reclaims the space their build output takes. Instead of deleting folders by name, it runs the toolchain's own clean command: `cargo clean` for Rust, `flutter clean` for Flutter, `./gradlew clean` for Gradle, `swift package clean` for Swift packages and so on.

It knows 50 toolchains, from Node.js, Python and Xcode to Zig, Unity and LaTeX. Nested projects count too, such as a Rust crate inside a Flutter app whose output `flutter clean` never touches.

- A dry run measures what would be freed before anything is removed, or you can skip it.
- You pick all, none or exactly the projects to clean, and they clean in parallel.
- The report shows what was actually freed, and the full log can be exported.

When a project's toolchain is not installed, Kruftle can fall back to deleting the folder directly. That happens only for folder names the stack declares, only after you tick a box for that run, and never for files git tracks. It refuses to scan the root, your home folder or system paths, and it never follows symlinks.

The same Flutter app runs on Windows and Linux. On the Mac it needs macOS 12 or later, as a Universal build for Apple silicon and Intel. Version 0.2.14 is ad-hoc signed and not notarized, so the first launch has to be allowed in System Settings. A Homebrew tap from the developer installs it too.
