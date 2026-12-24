---
name: "AFFiNE"
summary: "A local-first workspace that combines block-based docs, an infinite whiteboard and database views in one app."
category: "Productivity"
tags:
  - notes
  - whiteboard
  - knowledge-base
  - databases
  - local-first
  - note-taking
  - cross-platform
alternativeTo:
  - notion
  - onenote
  - miro
repository: https://github.com/toeverything/AFFiNE
website: https://affine.pro
license: "MIT AND MPL-2.0"
licenseUrl: https://github.com/toeverything/AFFiNE/blob/canary/LICENSE
download: https://affine.pro/download
macos: "11"
arch: both
homebrew: "affine"
freeDownload: true
featured: false
added: '2026-10-29'
verified: '2026-10-29'
icon: ./assets/icon.png
sources:
  - https://github.com/toeverything/AFFiNE
  - https://github.com/toeverything/AFFiNE/blob/canary/LICENSE
  - https://github.com/toeverything/AFFiNE/blob/canary/LICENSE-MIT
  - https://github.com/toeverything/AFFiNE/blob/canary/packages/backend/server/LICENSE
  - https://github.com/toeverything/AFFiNE/blob/canary/packages/common/native/LICENSE
  - https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/native/Cargo.toml
  - https://affine.pro/download
  - https://github.com/toeverything/AFFiNE/releases
screenshots:
  - src: ./assets/screenshot.webp
    alt: "AFFiNE window with a document about storyboard software and an AI assistant panel on the right."
    source: "https://github.com/toeverything/AFFiNE/blob/376e3df4bae67b1ae9de8f2f70d3ea5fb620d00f/packages/frontend/core/public/imgs/screenshot2.png"
    credit: "AFFiNE contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/apps/electron/resources/icons/icon.icns
    credit: "TOEVERYTHING PTE. LTD."
    license: "MIT; upstream project asset, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/toeverything/AFFiNE/blob/376e3df4bae67b1ae9de8f2f70d3ea5fb620d00f/packages/frontend/core/public/imgs/screenshot2.png"
    credit: "AFFiNE contributors"
    license: "MIT AND MPL-2.0 (repository license); upstream project screenshot, trademarks retained"
---

AFFiNE puts written documents and a freeform whiteboard on the same canvas: any page can switch between a block editor and an edgeless view for sketches, diagrams and notes. Database blocks turn lists into tables and kanban boards, and pages link to each other to form a knowledge base. Workspaces are stored locally on the Mac and work offline; syncing and collaboration use AFFiNE Cloud or a self-hosted server.

The desktop client is AFFiNE's Community Edition. Most of the code is MIT-licensed, while the server and a shared native module carry an Enterprise Edition license that, by its own terms, places any part distributed in the Community Edition under MPL-2.0. The desktop app includes that native module, so it is covered by MIT and MPL-2.0, and the enterprise restrictions reach only parts that are not distributed in the Community Edition. Builds are available for Apple silicon and Intel Macs running macOS 11 or later.
