---
name: "AutoPkgr"
summary: "Sets up AutoPkg, picks its recipes and runs them on a schedule, so Mac admins get new app packages without the command line."
category: "Developer tools"
tags:
  - automation
  - packaging
  - mdm
  - app-management
repository: "https://github.com/lindegroup/autopkgr"
website: "https://www.lindegroup.com/autopkgr"
license: "Apache-2.0"
licenseUrl: "https://github.com/lindegroup/autopkgr/blob/master/LICENSE"
download: "https://github.com/lindegroup/autopkgr/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "autopkgr"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/lindegroup/autopkgr"
  - "https://github.com/lindegroup/autopkgr/blob/master/LICENSE"
  - "https://github.com/lindegroup/autopkgr/releases/tag/v2.0"
  - "https://github.com/lindegroup/autopkgr/wiki"
assets:
  - path: ./assets/icon.png
    source: https://github.com/lindegroup/autopkgr/releases/download/v2.0/AutoPkgr-2.0.dmg
    credit: AutoPkgr contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AutoPkgr puts a window in front of AutoPkg, the command-line tool Mac administrators use to download new versions of apps and turn them into packages for their management system. The Install tab installs AutoPkg and Git for you. From there you add recipe repositories, tick the recipes you want and choose how often they run.

Each run checks the vendors for new versions and builds whatever changed. When something new arrives, AutoPkgr can tell you by email, Slack, Microsoft Teams or a macOS notification. The Integrations tab connects AutoPkg to Munki and to the JamfUploader processors for Jamf Pro. Recipes written in YAML now show up in the list alongside the older plist ones, and the recipe list is a plain text file you can edit by hand.

AutoPkgr does not replace AutoPkg. It needs AutoPkg underneath and spares you typing its commands. That makes it most useful for setting AutoPkg up quickly on a packaging Mac and keeping it on a timer. The Linde Group maintains it, and the wiki covers each integration.

Version 2.0, from July 2026, dropped an old mail library that held the app back from running natively. It is now a universal app for Apple silicon and Intel and needs macOS 11 or later. The build is signed and notarized. Homebrew's own cask installs it from the project's releases.
