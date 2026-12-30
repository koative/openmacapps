---
name: Rota
summary: Runs shell commands and coding agents on a schedule and keeps every result in one inbox.
category: Developer tools
tags:
  - scheduler
  - automation
  - coding-agents
  - menu-bar
  - shell
repository: https://github.com/wiltodelta/rota
website: https://wiltodelta.com/projects/rota/
license: Apache-2.0
licenseUrl: https://github.com/wiltodelta/rota/blob/main/LICENSE
download: https://github.com/wiltodelta/rota/releases/latest
freeDownload: true
macos: '15'
arch: apple-silicon
homebrew: wiltodelta/tap/rota
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/wiltodelta/rota
  - https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/README.md
  - https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/docs/user-guide.md
  - https://github.com/wiltodelta/rota/blob/main/LICENSE
  - https://github.com/wiltodelta/rota/releases/tag/v0.2.67
  - https://wiltodelta.com/projects/rota/
assets:
  - path: ./assets/sessions.webp
    source: https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/docs/screenshots/sessions-light.png
    credit: Victor Kuznetsov
    license: Apache-2.0
  - path: ./assets/schedule.webp
    source: https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/docs/screenshots/schedule-light.png
    credit: Victor Kuznetsov
    license: Apache-2.0
  - path: ./assets/icon.png
    source: https://wiltodelta.com/brand/rota.svg
    credit: Victor Kuznetsov
    license: Apache-2.0; upstream app icon rendered from SVG to PNG, trademarks retained
screenshots:
  - src: ./assets/sessions.webp
    alt: Rota with a list of routines and sessions on the left and the result of a daily code review on the right.
    source: https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/docs/screenshots/sessions-light.png
    credit: Victor Kuznetsov
  - src: ./assets/schedule.webp
    alt: A weekly report routine in Rota with its schedule switch, Run Now and Edit buttons.
    source: https://github.com/wiltodelta/rota/blob/4b5fac6ed0f6698b62e3410846793a53bbbf5bca/docs/screenshots/schedule-light.png
    credit: Victor Kuznetsov
icon: ./assets/icon.png
---

Have a code review waiting every morning, or run a shell command each hour and read its output later. Rota sits in the menu bar, starts each job at its time and collects the results in one list. Shell jobs need no AI account.

For the other jobs you pick an agent: Claude Code, Codex, Grok Build, Antigravity or Pi. Each routine has its own project folder, model and schedule, and you can switch agents without building it again. The agent's command-line tool must be installed and signed in, and it uses your own account.

A finished run is a conversation you can continue. Ask about a finding, answer a question that holds up another run, or carry on in Terminal. Existing schedules from Claude Desktop and the Codex app can be imported as copies, which start paused.

Agents run without asking for permission. They can change files and use every tool they have while you are away. Use Rota only with projects and skills you trust, and keep the work in Git. A time limit can be set for each routine.

Routines, logs and attachments stay on the Mac, and there is no analytics. An agent still sends its prompts to its own service. Rota checks for updates daily and installs them when you choose.

It needs macOS 15 or later on Apple silicon.
