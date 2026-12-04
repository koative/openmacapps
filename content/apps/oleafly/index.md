---
name: "Oleafly"
summary: "Writes and compiles LaTeX, Typst and Markdown papers locally, with live coauthoring through a server your lab runs."
category: "Writing"
tags: ["latex", "markdown", "research", "collaboration", "git", "cross-platform"]
repository: "https://github.com/Oleafly/Oleafly"
website: "https://oleafly.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/Oleafly/Oleafly/blob/main/LICENSE"
download: "https://github.com/Oleafly/Oleafly/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
homebrew: "oleafly"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Oleafly/Oleafly"
  - "https://github.com/Oleafly/Oleafly/blob/main/LICENSE"
  - "https://github.com/Oleafly/Oleafly/releases/tag/v0.4.14"
  - "https://oleafly.com"
  - "https://github.com/Oleafly/oleafly-server"
  - "https://formulae.brew.sh/cask/oleafly"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Oleafly/Oleafly/blob/main/src-tauri/icons/icon.icns
    credit: Oleafly contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Oleafly is a desktop editor for research papers written in LaTeX, Typst or Markdown. You open a project folder or start from one of more than 1,700 templates, write in the editor, and compile on your own Mac. Tectonic, Typst and Pandoc are built in, so a first paper compiles with nothing else installed; TeX Live or MacTeX takes over when a project needs a full distribution.

The editor completes labels, citations and commands, checks errors as you type and shows an outline of the whole project. Clicking in the PDF jumps to the matching source line and back, and the last good PDF stays on screen while you fix a broken build.

- Every project is a Git repository that can push to GitHub, GitLab, Codeberg or your own server.
- Citations come from your Zotero library, and arXiv, Crossref, PubMed and other indexes can be searched from the editor.
- Spelling and grammar checks tuned for academic writing run on the Mac.
- A preflight check catches broken references, missing figures and unembedded fonts before submission.

Live collaboration needs an Oleafly Server, a single Rust program your lab installs on its own machine, with sign-in through GitHub or a university's OpenID Connect provider. Coauthors then see each other's cursors, comment and keep a shared history. Projects can also be imported from an Overleaf account. AI agents such as Claude Code or a local model can work inside a project if you connect one, with each change shown as a diff.

Oleafly needs no account of its own and collects no telemetry. It is still in beta. The Mac downloads are separate Apple silicon and Intel disk images, signed and notarized, and the bundle lists macOS 10.15 as its minimum.
