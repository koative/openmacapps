---
name: "Jutsu Studio"
summary: "Sends video clips and prompts to Higgsfield's AI video models and keeps every result in a local library."
category: "AI"
tags:
  - video-generation
  - video
  - mcp
  - menu-bar
repository: https://github.com/jutsuhq/jutsu-studio
website: https://jutsustudio.com/
license: "MIT"
licenseUrl: https://github.com/jutsuhq/jutsu-studio/blob/main/LICENSE
download: https://github.com/jutsuhq/jutsu-studio/releases/latest
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "jutsuhq/tap/jutsu-studio"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/jutsuhq/jutsu-studio", "https://github.com/jutsuhq/jutsu-studio/blob/main/LICENSE", "https://github.com/jutsuhq/jutsu-studio/blob/main/README.md", "https://github.com/jutsuhq/jutsu-studio/releases/tag/v0.2.9", "https://jutsustudio.com/", "https://github.com/jutsuhq/homebrew-tap/blob/main/Casks/jutsu-studio.rb"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/jutsuhq/jutsu-studio/blob/main/JutsuStudio/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Jutsu Studio contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Jutsu Studio sends your clips, images and prompts to Higgsfield's video models and downloads what comes back. Drop a MOV, HEVC or ProRes file on the window, pick the 4 to 30 second range you want, write a prompt and queue the job.

Generation happens on Higgsfield's servers, not on the Mac. You need a Higgsfield account with plan credits or a Higgsfield API key, and Higgsfield bills that account for each job. Only the range you pick is uploaded, after the app trims and transcodes it locally.

- Models include Higgsfield's own Genjutsu for motion transfer and restyling, plus Seedance, Kling, Wan and MiniMax versions offered through Higgsfield.
- Each button shows the cost of the job before you start it, and an optional daily cap stops spending past a limit.
- Jobs keep running in the background, show in the menu bar and resume after a restart or a dropped connection.
- Results are saved to a folder in Movies with their source, prompt and cost, so the library opens offline.
- Takes can be compared side by side, and export goes to ProRes 422 or H.264 for an editor.

Smoothing, slow motion, upscaling and subtitles run on the Mac without charge. A bundled MCP server lets Claude Code, Codex or Cursor queue jobs through the app.

The 0.2.9 build is a Universal app for Apple silicon and Intel, needs macOS 14 or later, and is signed and notarized. It is an unofficial client, not made by Higgsfield.
