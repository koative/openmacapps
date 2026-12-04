---
name: "Yonder"
summary: "Reminds you to rest your eyes every 20 minutes with a blurred break screen, plus posture and blink prompts."
category: "Productivity"
tags:
  - breaks
  - wellbeing
  - posture
  - pomodoro
  - menu-bar
  - cross-platform
repository: "https://github.com/RMoura98/yonder"
website: "https://rmoura98.github.io/yonder/"
license: "MIT"
licenseUrl: "https://github.com/RMoura98/yonder/blob/main/LICENSE"
download: "https://github.com/RMoura98/yonder/releases/latest"
macos: "10.15"
arch: both
notarized: false
freeDownload: true
homebrew: "rmoura98/tap/yonder"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/RMoura98/yonder"
  - "https://github.com/RMoura98/yonder/blob/main/LICENSE"
  - "https://github.com/RMoura98/yonder/releases/tag/v1.0.13"
  - "https://github.com/RMoura98/homebrew-tap/blob/main/Casks/yonder.rb"
  - "https://rmoura98.github.io/yonder/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/RMoura98/yonder/blob/main/app/src-tauri/icons/128x128@2x.png
    credit: Yonder contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Yonder sits in the menu bar and, every 20 minutes by default, asks you to look at something far away for 20 seconds. A countdown appears beside the pointer before each break, then the desktop blurs into a calm break screen on every display. A Gentle mode only dims the screen and lets clicks through, so a call or game carries on.

Presets set the rhythm, from Balanced to Deep Focus, Eye Care and Wellness, or you set your own timing with optional long breaks. Breaks wait while you type and pause during calls, screen sharing, recording, full-screen apps and Focus modes. Time away from the computer counts as a break.

- Posture and blink reminders appear as small widgets, with up to five custom reminders of your own.
- An optional Pomodoro mode merges its breaks with the eye breaks.
- Long breaks can guide you through eye and neck exercises.
- Statistics show streaks and a year heatmap, and export to CSV, Markdown or JSON.
- An evening filter warms and dims the screen on a schedule, and music can pause during breaks.

Skip difficulty ranges from Casual to Hardcore, where Skip must be held. Global hotkeys, `yonder://` links and shell hooks on break start and end allow scripting. The interface comes in English, Portuguese, Spanish, French, German, Simplified Chinese and Japanese.

Yonder is built with Tauri and also runs on Windows and Linux. The Mac disk image is Universal and declares macOS 10.15 or later. It is not notarized: open it with right-click and Open the first time, or install the cask from the developer's tap, which clears the quarantine flag.
