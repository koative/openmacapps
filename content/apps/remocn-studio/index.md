---
name: "Remocn Studio"
summary: "Has your coding agent build motion-graphics videos as Remotion projects while you watch a live preview and give notes."
category: "Media"
tags:
  - video
  - animation
  - coding-agents
  - claude-code
  - cross-platform
repository: "https://github.com/Remocn/remocn-studio"
website: "https://remocn.studio"
license: "MIT"
licenseUrl: "https://github.com/Remocn/remocn-studio/blob/main/LICENSE"
download: "https://github.com/Remocn/remocn-studio/releases/latest"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Remocn/remocn-studio"
  - "https://github.com/Remocn/remocn-studio/blob/main/LICENSE"
  - "https://github.com/Remocn/remocn-studio/releases/tag/v1.1.1"
  - "https://www.remotion.dev/license"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Remocn/remocn-studio/blob/main/src-tauri/icons/icon.icns
    credit: Remocn Studio contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Remocn Studio turns a description of a launch or product video into a Remotion project on your disk. A coding agent you already use writes the scenes as code, and a live preview updates as it works. When the take looks right, you export MP4, WebM, GIF or ProRes at up to 4K.

There is no timeline or keyframe editor. You give notes instead. Type them in the chat, or click an element in the preview to adjust its type, spacing and easing with controls. A Snapshot box dragged over the frame sends that crop to the chat as a picture. Changes made in the properties pane are written back into the source.

The agent works through seven stages, from analysing your material and brand to script, motion, build, choreography and review. Each stage leaves a Markdown file in the project, so you can read or overrule its decisions. A bundled set of motion components and design checks measures rendered frames for readability and timing.

- Export presets cover YouTube, Shorts, Reels, TikTok and Instagram in wide, vertical and square shapes.
- A DESIGN.md or a name and colours set once keep new videos on brand.
- Sound effects and music can come from your own ElevenLabs account, and each paid request waits for approval.

The studio drives the command-line tool of Claude Code, Codex, GitHub Copilot or Grok Build, signed in with the subscription you already pay for. It needs no separate API key. Rendering uses Remotion, which has its own licence terms, and larger companies may need a Remotion company licence.

Version 1.1.1 has separate downloads for Apple silicon and Intel Macs, declares macOS 10.13 as its minimum, and is signed and notarized.
