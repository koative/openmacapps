---
name: "ContextDaddy"
summary: "Inspects coding-agent skills, context and token use on your Mac, and reviews their invocation policies without storing prompts."
category: "Developer tools"
tags:
  - coding-agents
  - usage-tracking
  - local-first
  - monitoring
repository: "https://github.com/sarthakagrawal927/contextdaddy"
website: "https://daddyrad.com/context/"
license: "MIT"
licenseUrl: "https://github.com/sarthakagrawal927/contextdaddy/blob/main/LICENSE"
download: "https://github.com/sarthakagrawal927/contextdaddy/releases/latest"
maintenance: "unmaintained"
maintenanceNote: "The repository is archived; its last change was in November 2026."
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sarthakagrawal927/contextdaddy"
  - "https://github.com/sarthakagrawal927/contextdaddy/blob/main/LICENSE"
  - "https://github.com/sarthakagrawal927/contextdaddy/releases/latest"
  - "https://daddyrad.com/context/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/sarthakagrawal927/contextdaddy/releases/download/v0.2.12-22/ContextDaddy-0.2.12-22-arm64.dmg"
    credit: "Sarthak Agrawal"
    license: "MIT; upstream app icon, trademarks retained"
---

Check which skills Codex, Claude, Cursor, Devin, and Grok can discover on your Mac, and see what those agents consume. ContextDaddy reads local roots without capturing prompt bodies, responses, tool arguments, or results, and marks every value as measured, derived, estimated, partial, or unavailable.

Views cover Usage, Skills, Memory, Projects, and Run telemetry. The Skills view merges duplicate skills while retaining each agent's invocation policy and exact manual syntax for non-auto skills. You can preview eligible files up to 256 KiB, edit or archive local skills with recovery history, and flag duplicate copies. Historical usage combines an offline bundled `ccusage` helper with a read-only Devin SQLite scan; Cursor stays inventory-only.

If you run a local collector, ContextDaddy reads loopback Prometheus metrics and Tempo sessions without altering telemetry settings. It requires macOS 14 or later on Apple silicon, with a Developer ID signed and notarized disk image. Skill management caps folders at 2,000 entries and 16 MiB, and rejects protected configuration files and symlinks inside a skill folder.

Provider allowance checks run on demand, or on opening Usage if you enable the opt-in switch, at most once per 15 minutes. The Claude check sends a GET request with your default Keychain sign-in and never writes credentials or triggers resets. The project has ended. Its GitHub repository is archived.
