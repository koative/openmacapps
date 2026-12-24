---
name: "Lotti"
summary: "A private logbook for tasks, journal entries, voice notes and time, with encrypted sync and AI assistants you approve."
category: "Productivity"
tags:
  - tasks
  - time-tracking
  - local-ai
  - encryption
  - cross-platform
repository: https://github.com/matthiasn/lotti
website: https://matthiasn.github.io/lotti/
license: "GPL-3.0"
licenseUrl: https://github.com/matthiasn/lotti/blob/main/LICENSE
download: https://github.com/matthiasn/lotti/releases/latest
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/matthiasn/lotti
  - https://github.com/matthiasn/lotti/blob/main/LICENSE
  - https://github.com/matthiasn/lotti/releases/latest
  - https://matthiasn.github.io/lotti/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/matthiasn/lotti/main/assets/icon/app_icon_1024_mac.png
    credit: "Matthias Nehlsen"
    license: "GPL-3.0 repository asset; name and icon retained by Matthias Nehlsen"
---

Capture a rambling voice note anywhere in the app and review the task and checklist Lotti drafts from it. Tasks support estimates, priorities, due dates, labels, and linked GitHub pull requests. Alongside them, you can track time against a daily plan and keep a journal of notes, photos, recordings, and measurements. Optional sections add projects, goals, habits, people, and events. AI agents watch what you record and propose updates or summaries, though changes wait for your approval except for a small set of pre-approved writes such as transcription.

Lotti does not encrypt its local SQLite database today, so you must rely on macOS full-disk encryption to protect sensitive entries on your computer. The app also has no inference backend of its own. You either bring your own API key, run local models, or turn AI off completely. Today, local models are not yet fast enough for daily agent use.

Devices sync through a private Matrix homeserver you provide, using end-to-end encryption verified by comparing emoji. There is no Lotti cloud, account, or server-side backup. The relay sees only ciphertext, though its operator can read metadata like timing and IP addresses. Requests also leave your Mac for your chosen AI provider, and for GitHub if you link pull requests. Synced AI keys or GitHub tokens stay in the local sync outbox for about a week after sending. The build is notarized, so macOS opens it normally.
