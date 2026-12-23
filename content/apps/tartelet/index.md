---
name: "Tartelet"
summary: "Runs GitHub Actions jobs in throwaway macOS virtual machines on your own Mac, started from the menu bar."
category: "Developer tools"
tags:
  - "github"
  - "virtual-machines"
  - "virtualization"
  - "automation"
  - "menu-bar"
repository: "https://github.com/framna-dk/tartelet"
website: "https://github.com/framna-dk/tartelet"
license: "MIT"
licenseUrl: "https://github.com/framna-dk/tartelet/blob/main/LICENSE"
download: "https://github.com/framna-dk/tartelet/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/framna-dk/tartelet"
  - "https://github.com/framna-dk/tartelet/releases/tag/0.12.0"
  - "https://github.com/framna-dk/tartelet/blob/main/README.md"
  - "https://github.com/framna-dk/tartelet/wiki/Installing-Tartelet"
  - "https://github.com/framna-dk/tartelet/wiki/Configuring-Tartelet"
  - "https://github.com/framna-dk/tartelet/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/framna-dk/tartelet/blob/main/Tartelet/Assets.xcassets/AppIcon.appiconset/Artboard_512x512.png", "credit": "Tartelet contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Tartelet gives each GitHub Actions job a fresh macOS virtual machine on hardware you own. Pick Start in the menu bar and it clones a prepared machine, boots it and registers it as a self-hosted runner. When the job ends, it deletes the clone and starts over.

That cycle takes about 25 to 30 seconds between jobs. Nothing a job leaves behind reaches the next one, because every run begins from the same image. One Mac can run up to two machines at a time, the limit Apple's Virtualization framework sets for macOS guests.

Preparation takes longer than daily use:

- Install Tart, the command-line tool that does the cloning and running, with Homebrew. It is a separate, source-available project with its own terms.
- Create a GitHub App for your organization or repository and give Tartelet its ID and private key, which it keeps in the Keychain.
- Build a base virtual machine and choose it in the settings, along with the number of machines and the runner's name and labels.

Choosing Stop shuts the machines down and cancels any job that is still running. There is no Linux or Windows guest support here; the app is meant for teams that build Apple software and want their own hardware behind GitHub's queue.

The current version, 0.12.0, dates from June 2025. It is a universal app, signed and notarized, and needs macOS 14 or later. Homebrew also carries it as `brew install --cask tartelet`. The project moved from the shapehq account to framna-dk, so older links redirect.
