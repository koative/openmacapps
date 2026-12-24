---
name: "AI Gist"
summary: "Local-first prompt manager with variables, Jinja templates, AI-assisted generation and tuning, and version history."
category: "AI"
tags:
  - local-first
  - local-ai
  - language-models
repository: "https://github.com/yarin-zhang/AI-Gist"
website: "https://getaigist.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/yarin-zhang/AI-Gist/blob/main/LICENSE"
download: "https://github.com/yarin-zhang/AI-Gist/releases/latest"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yarin-zhang/AI-Gist"
  - "https://github.com/yarin-zhang/AI-Gist/blob/main/LICENSE"
  - "https://github.com/yarin-zhang/AI-Gist/releases"
  - "https://getaigist.com"
  - "https://apps.apple.com/app/ai-gist/id6762559220"
  - "https://github.com/yarin-zhang/AI-Gist/blob/main/PRIVACY.md"
  - "https://github.com/yarin-zhang/AI-Gist/blob/main/docs/README.en.md"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/yarin-zhang/AI-Gist/main/resources/icon.png"
    credit: "yarin-zhang (AI Gist contributors)"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
---

Save a prompt in AI Gist with blanks such as `{{name}}`, and next time you pick it, fill in the values and copy the finished text into whichever chat or coding tool you use. Each copy is recorded in the usage history. Jinja templates handle prompts that need more logic than simple substitution.

The library can be browsed as cards, a table or categories, with tags, ratings, favorites and version history. Once you add a model, AI Gist can also write a prompt for you, rewrite one to be more specific or detect variables in existing text. Ollama and LM Studio work for local models, and online services such as OpenAI and DeepSeek need your own credentials.

Prompts and settings are stored on the Mac, with CSV export and backup or sync through WebDAV or iCloud. Using an online model sends the prompt to that provider. Update checks send the installed version to GitHub. The developer says there is no analytics, telemetry or advertising.

There are separate Mac downloads for Apple silicon and Intel. The project says signed and notarized versions open directly, while older unsigned ones need an `xattr` command in Terminal. Releases also cover Windows, Linux and Android, and an iOS app is on the App Store.
