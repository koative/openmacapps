---
name: "Deploylight"
summary: "Shows Vercel, Cloudflare Workers Builds, and GitHub Actions deploy status in your menu bar with links to each run."
category: "Developer tools"
tags:
  - menu-bar
  - development
  - monitoring
  - developer-utilities
repository: "https://github.com/andrewk17/deploylight"
website: "https://deploylight.akim.workers.dev/"
license: "MIT"
licenseUrl: "https://github.com/andrewk17/deploylight/blob/main/LICENSE"
download: "https://github.com/andrewk17/deploylight/releases"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/andrewk17/deploylight"
  - "https://github.com/andrewk17/deploylight/blob/main/LICENSE"
  - "https://github.com/andrewk17/deploylight/releases"
  - "https://deploylight.akim.workers.dev/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/andrewk17/deploylight/releases/download/v0.3.0/Deploylight-v0.3.0.zip"
    credit: "Deploylight contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Watch Vercel deployments, Cloudflare Workers Builds, and GitHub Actions runs build, succeed, or fail right from your menu bar. The icon tracks a running build or the latest deploy, showing the project name and elapsed time while a build runs. Recent entries merge all connected providers newest first with environment badges and branch names, while Projects groups each project's latest production deploy and history. Clicking any row opens it in its provider.

You can filter by environment, state, and git branch, pick specific projects or workflows, and toggle opening at login. By default, GitHub watches workflows with "deploy" in the name or path; a queued run shows "Stuck in queue" after a newer run of that workflow starts, or after one day.

The app requires macOS 13 or later on an Apple silicon Mac and is code-signed and notarized. Cloudflare support covers only Workers Builds linked to GitHub or GitLab, not Pages projects or direct Wrangler deploys, and needs a user API token rather than an account-owned one. GitHub monitoring covers up to 30 workflows, and Cloudflare checks up to 20 Workers per request.

By default, Deploylight polls provider APIs directly from your Mac every 15 seconds, or every 2 seconds while something is building. It stores your tokens in the macOS Keychain and only reads from each account. An optional daily update check adds a link when a newer release is available without downloading anything.
