---
name: "Headless Guard"
summary: "Finds and stops orphaned headless browsers left by automation, leaving your normal Chrome session alone."
category: "Developer tools"
tags:
  - headless-browser
  - automation
  - browser
  - cleanup
repository: "https://github.com/study8677/HeadlessGuard"
website: "https://github.com/study8677/HeadlessGuard"
license: "MIT"
licenseUrl: "https://github.com/study8677/HeadlessGuard/blob/main/LICENSE"
download: "https://github.com/study8677/HeadlessGuard/releases"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/study8677/HeadlessGuard"
  - "https://github.com/study8677/HeadlessGuard/blob/main/LICENSE"
  - "https://github.com/study8677/HeadlessGuard/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/study8677/HeadlessGuard/releases/download/v0.1.0/HeadlessGuard-v0.1.0-macOS-arm64.zip
    credit: Headless Guard contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When a Playwright, Puppeteer, Rod, WebDriver, or Selenium job leaves an invisible browser running, you open Headless Guard to inspect that tree and shut it down. It separates orphaned automation browsers from your normal Chrome session.

- Groups launchers, browser roots, renderers, GPU processes, and utilities into one session across Chrome, Chromium, Edge, Firefox, and WebKit.
- Scores each session using visible signals like headless flags, isolated profiles, debugging pipes, parentage, and age.
- Stays observe-only by default and hard-protects ordinary windows, standard profiles, extensions, and unrelated Node or Codex workers.
- Stops confirmed trees in stages by sending SIGTERM to the launcher first, revalidating, and sending SIGKILL only to matching survivors.
- Pairs its SwiftUI dashboard and menu bar status with a scriptable CLI for scan, JSON output, dry-run rescue, watch, and doctor.

It requires macOS 13 or later. The prebuilt archive targets Apple Silicon, though source builds use your Swift toolchain's architecture. Because the release is ad-hoc signed and not Apple-notarized, right-click and choose Open on first launch. Check the download against SHA256SUMS.txt. Automatic cleanup is opt-in, and headed or single-signal sessions remain review-only.

The developer says it runs locally without administrator access, Accessibility, Full Disk Access, or browser extensions. It makes no network requests, collects no telemetry, and never reads history, cookies, page contents, or credentials, leaving automation profiles untouched.
