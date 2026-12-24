---
name: "EnvPane"
summary: "Preference pane that sets environment variables for GUI and terminal apps and applies changes without logging out."
category: "Utilities"
tags:
  - developer-utilities
  - development
  - customization
repository: "https://github.com/hschmidt/EnvPane"
website: "https://github.com/hschmidt/EnvPane"
license: "Apache-2.0"
licenseUrl: "https://github.com/hschmidt/EnvPane/blob/master/LICENSE"
download: "https://github.com/hschmidt/EnvPane/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/hschmidt/EnvPane"
  - "https://github.com/hschmidt/EnvPane/blob/master/LICENSE"
  - "https://github.com/hschmidt/EnvPane/releases"
---

Open System Settings, add a variable to the Environment Variables table, and both GUI apps and terminal sessions can inherit it. EnvPane restores support for `~/.MacOSX/environment.plist` and pushes updates to your user `launchd` session within a few seconds, with no logout or reboot required.

A bundled `launchd` agent runs at login and whenever `~/.MacOSX/environment.plist` changes, so manual edits to that file work the same way as using the interface. You must quit and relaunch already running apps for them to pick up updated values.

- Values support `$VAR` and `${VAR}` references to other variables, plus `$(command)` substitution run through `/bin/sh -c`.
- Write `$$` for a literal dollar sign, and use `$()` or `${}` to escape closing characters inside substitutions.
- Install for the current user only, because the bundled agent watches a path inside your home folder.
- Removing the pane clears its agent files but keeps `~/.MacOSX/environment.plist`.

EnvPane cannot set `PATH` or `DYLD_` variables due to macOS restrictions. It requires macOS 12 Monterey or later and runs on Intel and Apple Silicon. The release build is code-signed but not notarized, so macOS quarantines it until you remove the quarantine attribute with `xattr`.
