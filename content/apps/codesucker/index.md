---
name: "CodeSucker"
summary: "Turns a local code project into the source-code document required for Chinese software copyright registration."
category: "Developer tools"
tags:
  - code
  - offline
  - cross-platform
repository: https://github.com/fanbuz/codesucker
website: https://github.com/fanbuz/codesucker
license: "Apache-2.0"
licenseUrl: https://github.com/fanbuz/codesucker/blob/main/LICENSE
download: https://github.com/fanbuz/codesucker/releases
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/fanbuz/codesucker
  - https://github.com/fanbuz/codesucker/blob/main/LICENSE
  - https://github.com/fanbuz/codesucker/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/fanbuz/codesucker/main/packages/app/build/icon.png
    credit: "fanbuz"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Drop a local project folder into CodeSucker and walk through a five-step wizard to assemble source-code registration documents. It scans UTF-8, GBK, GB18030, and UTF-16 files up to 2 MiB each, respects your `.gitignore`, and reports skipped or binary files instead of hiding them.

The macOS builds for Apple silicon and Intel use ad hoc signatures without Developer ID notarization, so Gatekeeper may block first launch. It cannot verify the publisher. Check `SHA256SUMS.txt` before opening the app, and allow it in System Settings under Privacy and Security if blocked. If macOS reports the app as damaged, the README documents removing its quarantine flag with `xattr -rd com.apple.quarantine`.

A character-by-character parser strips comments without breaking strings, drops blank lines, converts tabs to spaces, and masks API keys, passwords, internal IPs, and phone numbers. It trims projects past 3,000 lines to the first and last 1,500 lines, paginates every 50 lines, and exports Word and text files plus a third-party clues summary. A pre-export check flags short pages, header mismatches, and author conflicts as warnings or rejection risks.

Scanning, cleaning, pagination, and export run offline on your Mac without any local or cloud LLM. Startup update checks fetch public GitHub release metadata only. Downloading an update never sends source code, paths, or project settings.
