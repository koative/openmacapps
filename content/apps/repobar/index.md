---
name: "RepoBar"
summary: "Keeps GitHub issues, pull requests, CI status, and releases for many repositories in a single menu bar menu."
category: "Developer tools"
tags:
  - github
  - menu-bar
  - monitoring
  - git
repository: "https://github.com/steipete/RepoBar"
website: "https://repobar.app/"
license: "MIT"
licenseUrl: "https://github.com/steipete/RepoBar/blob/main/LICENSE"
download: "https://github.com/steipete/RepoBar/releases/latest"
macos: "15"
freeDownload: true
homebrew: "repobar"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/steipete/RepoBar"
  - "https://github.com/steipete/RepoBar/blob/main/LICENSE"
  - "https://github.com/steipete/RepoBar/releases/latest"
  - "https://formulae.brew.sh/cask/repobar"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/steipete/RepoBar/main/Icon.icns"
    credit: "Peter Steinberger"
    license: "MIT repository asset; app name and icon retained by Peter Steinberger"
---

When you track many GitHub repositories, RepoBar puts issues, pull requests, CI runs, releases, and recent activity in one menu bar menu. Select a repository to drill in. Workflow runs, branches, tags, and commits appear there.

After browser sign-in, GitHub.com access uses a GitHub App user token limited to the user and where the app is installed. Install the GitHub App on an organization for its private repositories, or use a Personal Access Token with read access for SAML SSO. GitHub Enterprise works with a configured HTTPS host and OAuth settings.

- Filter repositories by pinned, local, or active work, and RepoBar keeps that choice across relaunches.
- Point RepoBar at a local projects folder to inspect branches, worktrees, dirty files, and upstream status; optional auto-sync only fast-forwards clean, non-detached repositories.
- Seed the persistent SQLite cache from git-backed archive snapshots when rate-limited, leaving the source archive untouched.
- Install the bundled `repobar` command-line tool from Preferences for `--plain` tables or `--json` output.

RepoBar requires macOS 15 or newer. RepoBar ships as a signed app archive or Homebrew cask. Release builds store credentials in the macOS Keychain, while debug builds write them to files. RepoBar opens from the local SQLite cache and refreshes GitHub data in the background, showing REST and GraphQL quotas and cooldowns. An optional clipboard monitor spots GitHub URLs, issue references, and commit hashes, checking the cache before making a live request.
