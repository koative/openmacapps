---
name: "M1K3"
summary: "Local AI assistant for Apple silicon Macs that answers from your documents and memories on the device."
category: "AI"
tags:
  - local-ai
  - privacy
  - offline
  - ai-client
repository: "https://github.com/Round-Tower/M1K3"
website: "https://m1k3.app"
license: "FSL-1.1-ALv2"
sourceAvailability: "source-available"
licenseNotes: "Functional Source License 1.1 with an Apache-2.0 future licence. Any purpose except a Competing Use is permitted; internal use, non-commercial education and research, and professional services for a licensee are specifically included. A Competing Use, meaning a commercial product or service that substitutes for M1K3 or offers substantially similar functionality, is not. Each version converts to Apache-2.0 two years after it is published; the build published on 2026-11-06 converts on 2028-11-06. Revisions published before 2026-09-09 remain under Apache-2.0. The M1K3 name, mark, icon and voice are trademarks and are not licensed."
licenseUrl: "https://github.com/Round-Tower/M1K3/blob/master/LICENSE"
download: "https://github.com/Round-Tower/M1K3/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Round-Tower/M1K3"
  - "https://github.com/Round-Tower/M1K3/blob/master/LICENSE"
  - "https://github.com/Round-Tower/M1K3/blob/master/NOTICE"
  - "https://github.com/Round-Tower/M1K3/releases/latest"
  - "https://m1k3.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Round-Tower/M1K3/master/assets/app-icon/AppIcon.iconset/icon_256x256.png"
    credit: "Round Tower Software Ltd"
    license: "Trademark of Round Tower Software Ltd; not covered by the FSL-1.1-ALv2 code license"
---

M1K3 answers questions from your notes and PDFs, keeps a memory graph of dated facts, and speaks replies on your Mac. It offers Apple Foundation Models for quick chats, plus Qwen 3 4B and Gemma 4 12B via MLX. When you correct a fact, the memory graph keeps the older version instead of erasing it. It also includes live voice mode, encrypted on-device call transcription, a local agent, and a local OpenAI-compatible API. An optional MCP server links coding agents like Claude Code over a token-protected localhost address.

M1K3 requires macOS 26 or later on Apple silicon. It relies on smaller local models, not frontier ones, and still has open bugs. The DMG is a signed, notarized nightly build separate from the Mac App Store edition, whose helper is sandboxed and cannot edit other apps' config files.

The developer says it collects no telemetry. The DMG build has no cloud path at all. On the DMG build, network use is limited to downloading a larger model when requested and web search, which starts on with a Settings switch.

Only the Mac App Store build includes an opt-in Private Cloud Compute option, off by default. Thumbs-down feedback drafts an editable email in your mail app and sends nothing until you press Send. FSL-1.1-ALv2 covers personal and internal use, though competing commercial use is barred until each release converts to Apache-2.0 after two years.
