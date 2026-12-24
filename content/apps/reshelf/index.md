---
name: "reshelf"
summary: "Local catalogue of open-source repos on shelves, with clones grouped by category and updates pulled on demand."
category: "Developer tools"
tags:
  - git
  - github
  - organization
  - workspaces
repository: "https://github.com/aka-kika/reshelf"
website: "https://aka-kika.github.io/reshelf/"
license: "MIT"
licenseUrl: "https://github.com/aka-kika/reshelf/blob/main/LICENSE"
download: "https://github.com/aka-kika/reshelf/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/aka-kika/reshelf"
  - "https://github.com/aka-kika/reshelf/blob/main/LICENSE"
  - "https://github.com/aka-kika/reshelf/releases"
  - "https://aka-kika.github.io/reshelf/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/aka-kika/reshelf/releases/download/v1.16.1/reshelf-1.16.1.dmg"
    credit: "reshelf contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press ⌘K and paste a GitHub link to file a repository by category and shelf without an account. Three shelves rank value, while separate folders group repositories per project. The list works as a sortable table with multi-row selection, language and license filters, and a brush mark for notable interfaces.

Nothing clones automatically. Click Clone Repo to save a full clone under `~/reshelf/repos/<Category>/<repo>` using git from Apple's Command Line Tools. Read-only `git ls-remote` checks flag outdated clones, and the details panel lists incoming commits fetched from GitHub before you pull. Each license is sorted into four plain-language groups, with a prompt before cloning non-permissive repos.

A bundled agent skill installs for Claude Code or saves for other agents, requiring Python 3 and the GitHub CLI for READMEs and stars. When you add your own repositories, reshelf suggests shelf matches and explains each fit locally.

The app requires macOS 14 or later, runs on Apple silicon and Intel, and comes signed and notarized. Data stays under `~/reshelf`, with optional on-device Apple Intelligence for Capture Assist and fit notes. It contacts GitHub only for saved repos, update checks, and requested fits, using an optional Keychain token for private repos. Sparkle fetches signed updates from GitHub Pages, and automatic checks can be turned off. The developer states there is no sign-in or telemetry.
