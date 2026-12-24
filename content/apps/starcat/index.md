---
name: "Starcat"
summary: "Syncs GitHub stars into a searchable local library with tags, notes, rendered READMEs, and optional AI summaries."
category: "Developer tools"
tags:
  - git
  - search
  - organization
  - notes
repository: https://github.com/starcat-app/Starcat
website: https://starcat.ink
license: "MIT"
licenseUrl: https://github.com/starcat-app/Starcat/blob/main/LICENSE
download: https://apps.apple.com/app/starcat-for-github/id6788809803
macos: "15"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/starcat-app/Starcat
  - https://github.com/starcat-app/Starcat/blob/main/LICENSE
  - https://apps.apple.com/app/starcat-for-github/id6788809803
  - https://github.com/starcat-app/Starcat/releases
  - https://starcat.ink
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/starcat-app/Starcat/main/Starcat/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "dong4j"
    license: "MIT repository asset; Starcat name and logo retained by the developer"
---

Sign in with GitHub OAuth to pull your starred repositories into a local SQLite library where tags, notes, and reading status stay on your Mac. The main window renders READMEs with images and Mermaid diagrams alongside an inbox for GitHub notifications.

- Search combines SQLite FTS5 keyword matching with semantic search, plus JSON import and export for OhMyStar and Astral.
- A separate knowledge-base window answers questions across repositories you explicitly ingest, citing matching paragraphs while staying read-only by default.
- Built-in analyzers inspect downloaded source archives as a symbol graph or an architecture report.
- Bring your own API key for Gemini, OpenAI, Anthropic Claude, or DeepSeek, or run Ollama on-device.
- Optional support APIs feed Trending, Weekly, recommendations, and public share pages, and all of them can be self-hosted.

Official Mac App Store and Direct builds keep core organizing free, while Pro workflows, higher AI quotas, and code-intelligence features require a purchase or license. Building from the MIT-licensed source requires no Starcat license. The private `starcat-license-api` repository stays closed because it issues Direct licenses.

Starcat requires macOS 15 Sequoia or newer, and the Direct download is for Apple silicon Macs. GitHub tokens and AI keys live in Keychain. Aside from GitHub and your chosen AI provider, the app does not upload your knowledge base to a Starcat server by default.
