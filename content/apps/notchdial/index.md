---
name: "NotchDial"
summary: "Notch overlay for switching between AI coding agents and checking whether they are working or finished."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - app-switcher
  - menu-bar
repository: "https://github.com/kkssoswag/NotchDial"
website: "https://github.com/kkssoswag/NotchDial"
license: "MIT"
licenseUrl: "https://github.com/kkssoswag/NotchDial/blob/main/LICENSE"
download: "https://github.com/kkssoswag/NotchDial/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/kkssoswag/NotchDial"
  - "https://github.com/kkssoswag/NotchDial/blob/main/LICENSE"
  - "https://github.com/kkssoswag/NotchDial/releases"
---

Hover your MacBook notch to switch between three AI coding agents and see whether each one is working or finished. Click an entry to bring that app forward in about 12 milliseconds, or hover over the widened part beside the notch to open a session ledger.

- Three display modes switch from the menu bar: an Orbit black-hole view (Command+1), a Neon Sign (Command+2), and swaying Tear Tickets (Command+3).
- Working apps fan out beside the notch with a spinner, which turns into a green check until you open that app or clear its session row.
- Live status reads the agent's accessibility tree first, backed by optional Claude Code and Codex hooks or a file protocol under `~/.notchdial/status`.
- Inbound network data from `nettop` can keep an active turn alive after the accessibility tree closes, and you can disable it with a `defaults` command.
- You can replace the default ChatGPT (Codex), Cursor, and Claude targets by editing `Sources/Targets.swift` and rebuilding.

NotchDial requires a notched Apple silicon MacBook running macOS 13 or later, plus Accessibility permission for accurate status tracking. The prebuilt release zip is ad-hoc signed, so Gatekeeper warns once on first launch.

Rebuilding from source changes an ad-hoc signature and resets the Accessibility grant unless you create a local self-signed certificate. Optional debug logging writes to `~/Library/Logs/NotchDial/status.log` and redacts chat titles unless you opt in.
