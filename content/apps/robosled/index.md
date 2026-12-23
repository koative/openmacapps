---
name: "Robosled"
summary: "Shows the build and test jobs that coding agents have queued through robosled, and where the Mac's memory goes."
category: "Developer tools"
tags:
  - "menu-bar"
  - "coding-agents"
  - "memory"
  - "monitoring"
  - "processes"
repository: "https://github.com/robosled/robosled-menubar"
website: "https://github.com/robosled/robosled-menubar"
license: "MIT"
licenseUrl: "https://github.com/robosled/robosled-menubar/blob/main/LICENSE"
download: "https://github.com/robosled/robosled-menubar/releases/latest"
freeDownload: true
macos: "26"
arch: "apple-silicon"
notarized: true
homebrew: "robosled/tap/robosled-menubar"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/robosled/robosled-menubar"
  - "https://github.com/robosled/robosled"
assets:
  - path: ./assets/icon.png
    source: https://github.com/robosled/robosled-menubar/releases/download/v0.4.1/robosled-menubar-0.4.1.zip
    credit: robosled contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Robosled puts the queue of the `robosled` command in the menu bar. That command makes the builds and tests of several coding agents wait until there is enough free memory, so eight agents do not start eight test runs at once. It has no window of its own, and this app is the one place to watch it.

The panel lists what is running, with the memory each job uses and reserves, and what is waiting, with the reason. Below that, a bar splits the Mac's memory between the jobs, Docker, the largest other apps and what is still free. A timeline looks back over the last hours.

You can act on it from the same place:

- Move a waiting job up, start it now or withdraw it.
- Stop a running job, or change how much memory it reserves.
- Quit another app that takes too much. This and stopping a job always ask first.
- Set aside a share of memory that robosled must leave to you.

Other machines can be added by their `ssh` name, provided they have robosled and accept a key without asking for a password.

Without robosled the app has nothing to show, and neither the download nor the Homebrew cask installs it. Get the command from its own repository first, then route your agents' builds through it.

The app is notarized and requires an Apple silicon Mac with macOS 26 or later. Its only connection of its own is a daily look at GitHub for a new version. Both projects are young, and new versions of the app often expect a recent robosled.
