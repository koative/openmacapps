---
name: "CoWork OS"
summary: "Open-source desktop AI app for files, documents, the browser and scheduled jobs, with every step visible and approvable."
category: "AI"
tags:
  - ai-agent
  - automation
  - local-ai
alternativeTo:
  - claude-cowork
repository: "https://github.com/CoWork-OS/CoWork-OS"
website: "https://coworkosapp.com"
license: "MIT"
licenseUrl: "https://github.com/CoWork-OS/CoWork-OS/blob/main/LICENSE"
download: "https://github.com/CoWork-OS/CoWork-OS/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/CoWork-OS/CoWork-OS"
  - "https://github.com/CoWork-OS/CoWork-OS/blob/main/LICENSE"
  - "https://github.com/CoWork-OS/CoWork-OS/releases"
  - "https://coworkosapp.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/CoWork-OS/CoWork-OS/main/build/icon.png"
    credit: "CoWork-OSS Contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

CoWork OS is a desktop AI app that works on your files, documents, browser, inbox and scheduled jobs. It shows each file read, command and edit as it happens. With the default Ask for approval profile, the agent works freely inside your workspace but waits for your answer before anything leaves it, such as sending a message, using the network or credentials, or exporting files. It suits people who want an agent they can watch and control, with memory, workspace and history kept on their own machine. Model providers may charge for the usage you run. Claude Cowork is tied to Anthropic's models and can continue in its cloud. CoWork OS does the work on your Mac with the provider you pick.

The README lists Apple silicon and macOS 13 or later for the install script and the DMG, and says Intel Macs can use the npm install with Node.js 24. The DMG is not notarized, so on first launch you must choose Open Anyway under System Settings > Privacy & Security. The README says the curl install script avoids that prompt.
