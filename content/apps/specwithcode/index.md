---
name: "SpecWithCode"
summary: "Gives each project a coordinator running Claude Code, Codex and Copilot threads side by side, moving work when a plan runs out."
category: "AI"
tags:
  - coding-agents
  - agents
  - claude-code
  - worktrees
  - usage-tracking
repository: "https://github.com/anton-abyzov/specwithcode"
website: "https://specwithcode.com"
license: "MIT"
licenseUrl: "https://github.com/anton-abyzov/specwithcode/blob/main/LICENSE"
download: "https://github.com/anton-abyzov/specwithcode/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/anton-abyzov/specwithcode"
  - "https://github.com/anton-abyzov/specwithcode/blob/main/LICENSE"
  - "https://github.com/anton-abyzov/specwithcode/releases/tag/v1.1.28"
  - "https://specwithcode.com"
---

SpecWithCode puts a coordinator in charge of each project. You give it one goal, and it starts worker threads on the coding agents you are signed in to, such as Claude Code, Codex and GitHub Copilot, each with its own provider and model. The results come back in one conversation.

Its main trick is limits. Models sit on Daily, Complex and Review tracks, and when one plan hits its cap, a project rule can move the thread to another signed-in provider with room left. It can also offer the switch and wait, or wait for the reset.

- A review by a different model family, started from the thread menu or when a piece of work finishes.
- Sheets with .xlsx and .csv export, Excalidraw whiteboards, forms and HTML reports that agents build and keep on an Artifacts shelf.
- With the companion SpecWeave tool, specs, acceptance criteria and task records live as files in the repository.
- Other Macs, Linux boxes and Windows PCs can join, and phone apps approve commands remotely.

It uses your own subscriptions or API keys and sells no inference. One machine needs no account. A command-line tool starts and reads threads from scripts.

SpecWithCode is an Electron app. The Mac download is an Apple silicon build for macOS 13 or later, signed and notarized. New releases arrive several times a week.
