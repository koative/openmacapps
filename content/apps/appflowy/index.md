---
name: "AppFlowy"
summary: "Combines documents and databases with grid, board and calendar views in one workspace you can also self-host."
category: "Productivity"
tags: ["notes", "workspace", "databases", "note-taking"]
alternativeTo: ["notion", "trello"]
repository: "https://github.com/AppFlowy-IO/AppFlowy"
website: "https://appflowy.com/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/AppFlowy-IO/AppFlowy/blob/main/LICENSE"
download: "https://github.com/AppFlowy-IO/AppFlowy/releases"
arch: both
freeDownload: true
homebrew: "appflowy"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/AppFlowy-IO/AppFlowy", "https://github.com/AppFlowy-IO/AppFlowy/blob/main/LICENSE", "https://github.com/AppFlowy-IO/AppFlowy/blob/main/README.md", "https://github.com/AppFlowy-IO/AppFlowy/releases", "https://appflowy.com", "https://appflowy.com/download", "https://appflowy.com/pricing", "https://appflowy.com/what-is-new", "https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.15.0", "https://www.notion.com/help/intro-to-databases"]
screenshots:
  - src: ./assets/screenshot.webp
    alt: "AppFlowy window with a Weekly Brief page of links next to an AI briefing chat panel."
    source: "https://github.com/user-attachments/assets/619ea154-f714-4859-ad28-4f0bdf5028f7"
    credit: "AppFlowy contributors"
assets: [{"path": "./assets/icon.svg", "source": "https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/resources/flowy_icons/40x/app_logo.svg", "credit": "AppFlowy contributors", "license": "AGPL-3.0; project trademarks remain with their owners"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/user-attachments/assets/619ea154-f714-4859-ad28-4f0bdf5028f7", "credit": "AppFlowy contributors", "license": "AGPL-3.0 (repository license); upstream README screenshot, trademarks retained"}]
icon: "./assets/icon.svg"
---

AppFlowy keeps pages and databases in one workspace. You write documents built from blocks and store structured records in databases that you view as a grid, a board or a calendar.

- Grid views list records as rows, with filters that understand relative dates like today or tomorrow.
- Board views group cards into columns, with sorting and calculations per column.
- Calendar views place records by date, let events span several days, have a weekly view, and change dates when you drag an event.
- Relation properties link records across databases and can be used to group them.

The AI tools include search, a writing assistant, a chatbot and meeting notes with transcripts. The free Personal plan on AppFlowy Cloud limits several of them to a trial, and the pricing page lists a Local AI option.

The developers built AppFlowy as an answer to Notion, and both mix pages with databases. The difference is where it runs: the code is AGPL-3.0, and a team can host the server on its own machines, including air-gapped networks, in place of AppFlowy Cloud.

The desktop app is written in Flutter and Rust. Version 0.15.0 comes as Apple silicon, Intel and Universal disk images, and companion apps exist for iPhone and Android.
