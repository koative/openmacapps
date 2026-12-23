---
name: "JadeAI"
summary: "Builds resumes with a drag-and-drop editor, 50 templates and optional AI help from your own key."
category: "Productivity"
tags:
  - documents
  - writing
  - ai-writing
repository: "https://github.com/LingyiChen-AI/JadeAI"
website: "https://jadeai.cturing.cn/"
license: "Apache-2.0"
licenseUrl: "https://github.com/LingyiChen-AI/JadeAI/blob/main/LICENSE"
download: "https://github.com/LingyiChen-AI/JadeAI/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/LingyiChen-AI/JadeAI"
  - "https://github.com/LingyiChen-AI/JadeAI/blob/main/LICENSE"
  - "https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2"
  - "https://jadeai.cturing.cn/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/LingyiChen-AI/JadeAI/blob/main/resources/build/icon.icns
    credit: JadeAI contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

JadeAI lays out a resume on a page you edit directly. Click a field to change it, drag sections into another order and pick from 50 templates, some of them plain enough for applicant tracking systems. Colors, fonts, spacing and margins have a live preview, and undo goes back 50 steps.

- Export to PDF, Word, HTML, plain text or JSON. One PDF option shrinks the content to fit a single page.
- Bold text, code and lists can be written in Markdown in most sections.
- A JSON file saved earlier can be imported again.

The AI features are optional and use a key you enter for OpenAI, Anthropic or a compatible service. With one, the app can read an existing PDF or image into the editor, compare a resume with a job description, check grammar, write a cover letter and translate between 10 languages. It can also run a mock interview with six kinds of interviewer and score the answers. The text of your resume goes to the provider you chose, and that provider bills you.

The desktop version needs no account. Resumes are kept in a database in your user Library folder. At launch the app asks GitHub whether a newer version exists, which a settings file can turn off. Removing the app leaves that data behind until you delete the folder.

Version 0.8.2 is an Electron app with separate downloads for Apple silicon and Intel, each about 270 MB. The Apple silicon build requires macOS 12 or later. The builds are ad-hoc signed and not notarized, so the first launch must be approved in System Settings. The interface is in Chinese and English.
