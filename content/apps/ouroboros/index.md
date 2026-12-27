---
name: Ouroboros
summary: Runs an AI agent that works with your files and browser, remembers past tasks and can rewrite its own code.
category: AI
tags:
  - ai-agent
  - agents
  - automation
  - computer-use
  - local-ai
  - cross-platform
repository: https://github.com/razzant/ouroboros
website: https://ouroboros-agent.ai/
license: MIT
licenseUrl: https://github.com/razzant/ouroboros/blob/main/LICENSE
download: https://github.com/razzant/ouroboros/releases/latest
freeDownload: true
macos: '12'
arch: apple-silicon
notarized: true
featured: false
added: '2026-12-27'
verified: '2026-12-27'
sources:
  - https://github.com/razzant/ouroboros
  - https://github.com/razzant/ouroboros/blob/fd9f5a479be6ee529b17df4e0e6ca9909e20b2ba/README.md
  - https://github.com/razzant/ouroboros/blob/main/LICENSE
  - https://github.com/razzant/ouroboros/releases/tag/v7.14.8
  - https://ouroboros-agent.ai/guide/access/
  - https://ouroboros-agent.ai/guide/consciousness/
  - https://ouroboros-agent.ai/guide/models/
  - https://ouroboros-agent.ai/guide/computer/
assets:
  - path: ./assets/project-room.webp
    source: https://github.com/razzant/ouroboros/blob/fd9f5a479be6ee529b17df4e0e6ca9909e20b2ba/assets/swarm-harnesses.jpg
    credit: razzant and the Ouroboros contributors
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/razzant/ouroboros/blob/fd9f5a479be6ee529b17df4e0e6ca9909e20b2ba/assets/icon.icns
    credit: razzant and the Ouroboros contributors
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/project-room.webp
    alt: A project room in Ouroboros with helper tasks at work, each showing the coding tool and model that runs it.
    source: https://github.com/razzant/ouroboros/blob/fd9f5a479be6ee529b17df4e0e6ca9909e20b2ba/assets/swarm-harnesses.jpg
    credit: razzant and the Ouroboros contributors
icon: ./assets/icon.png
---

Give Ouroboros a task in its chat, and it uses your files, commands and a browser to finish it, handing parts of larger jobs to helper agents. Memory and project history carry over between sessions, and jobs can run on a schedule. Unlike most agents, it can also rewrite its own code, prompts and tools.

Read its settings before you let it work. On a fresh install:

- Access is set to Advanced. Ouroboros may change its own helper code after a review, while its core files stay locked. Light turns self-editing off.
- Background work, called Consciousness, is preselected in the setup wizard. It wakes on its own, starts tasks and commands, and may spend up to $15 in API calls every 24 hours.
- New paid work stops at $200 in total or $50 for one task, though calls already under way can go past that.
- Computer control is on, but clicks and screenshots still wait for your macOS permissions. The guide says it should ask before risky steps and that this is not guaranteed.

For its main model, sign in to Codex with a ChatGPT account, add an API key, or connect a server such as Ollama. A GGUF file can also run on your Mac at no cost. The project says it collects no telemetry, but what you send to an online model goes to that provider.

The Mac download is notarized, close to 1 GB, and needs Apple silicon with macOS 12 or later. On macOS 12, its Chromium browser tools don't work. Removing the app leaves its memory, code and your projects in the `Ouroboros` folder in your home folder.
