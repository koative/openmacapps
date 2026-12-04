---
name: "Takes"
summary: "Records talking-head videos with a voice-following teleprompter, then lets Claude Code or Codex cut them over MCP."
category: "Media"
tags:
  - video
  - screen-recording
  - teleprompter
  - camera
  - mcp
  - coding-agents
  - claude-code
repository: "https://github.com/marvtub/takes-public"
website: "https://gettakes.app"
license: "MIT"
licenseUrl: "https://github.com/marvtub/takes-public/blob/main/LICENSE"
download: "https://github.com/marvtub/takes-public/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/marvtub/takes-public"
  - "https://github.com/marvtub/takes-public/blob/main/LICENSE"
  - "https://github.com/marvtub/takes-public/releases/tag/v2026.11.11"
  - "https://gettakes.app"
  - "https://gettakes.app/download"
assets:
  - path: ./assets/icon.png
    source: https://github.com/marvtub/takes-public/blob/main/assets/Takes.icns
    credit: Marvin Aziz
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Takes records you talking to camera and hands the editing to a coding agent. You read from a teleprompter that scrolls with your voice, camera and screen are captured as two synced files, and you star the take you want to keep.

The rest happens in chat. Ask Claude Code, Codex or pi to storyboard the next video, cut the starred take or write the posts, and it works through an MCP server bundled with the app. On first launch Takes registers that server with the agents it finds, including Cursor, Gemini CLI, opencode and Claude Desktop, and installs skills for storyboards and video edits.

- Draft posts are previewed as LinkedIn, X, YouTube or Shorts would show them, with comments on a frame or a line.
- The library is plain folders in `~/Movies/Takes`, and the app updates when an agent changes a file.
- A chat panel inside the app runs your agent on your own plan.
- An iPhone companion reaches the Mac over Tailscale, but you install it yourself with Xcode.

Takes needs an Apple silicon Mac with macOS 15 or later and one of the supported agents. ffmpeg and Apple's developer tools are required; an install script or the Finish setup step adds them. Transcripts use whisper if present, and a Gemini key adds storyboard sketches and B-roll suggestions.

The disk image is not notarized, so the first launch needs Open Anyway in Privacy and Security settings. The project takes no pull requests, though forks are welcome.
