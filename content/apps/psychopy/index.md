---
name: "PsychoPy"
summary: "Builds and runs timed psychology and neuroscience experiments visually or in Python, locally or in a browser."
category: "Education"
tags:
  - science
  - research
  - psychology
  - cross-platform
repository: https://github.com/psychopy/psychopy
website: https://www.psychopy.org
license: "GPL-3.0"
licenseUrl: https://github.com/psychopy/psychopy/blob/dev/LICENSE
download: https://www.psychopy.org/download.html
arch: both
homebrew: "psychopy"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/psychopy/psychopy
  - https://github.com/psychopy/psychopy/blob/dev/LICENSE
  - https://github.com/psychopy/psychopy/releases
  - https://www.psychopy.org/download.html
  - https://github.com/psychopy/psychopy-app
  - https://github.com/psychopy/psychopy-studio
assets:
  - path: ./assets/icon.png
    source: https://github.com/psychopy/psychopy-studio/blob/dev/electron/src/resources/favicon@1024x1024.png
    credit: "Open Science Tools Ltd and PsychoPy contributors"
    license: "MIT (psychopy-studio repository); PsychoPy is a registered trademark, trademarks retained"
---

Lay out behavioral science experiments visually in Builder or script them in Python, then run them locally or as JavaScript in a browser. PsychoPy targets teaching labs and psychophysics research that require timed visual, audio, or microphone tasks.

On macOS, you can pick between PsychoPy Standalone, with separate Apple silicon and Intel disk images for Python 3.10 or 3.11, and PsychoPy Studio, the web-based interface. The main repository holds only the Python library, while the interfaces live in separate repositories for PsychoPy Studio and the legacy wxPython PsychoPy App.

If you downloaded an original Standalone installer for this release, replace it with the rebuilt `2026.2.5post1` file because the first build had a fault. In release 2026.2.5, GitLab group lookups refresh the token and Coder handles project authentication errors. PsychoPy is licensed under GPL-3.0, and documentation, a user forum, and a textbook are linked from the project.
