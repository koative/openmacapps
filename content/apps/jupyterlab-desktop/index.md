---
name: "JupyterLab Desktop"
summary: "The official desktop app for JupyterLab, with a bundled Python environment, saved sessions and remote server connections."
category: "Developer tools"
tags:
  - jupyter
  - python
  - data-analysis
  - science
  - cross-platform
alternativeTo:
  - matlab
repository: https://github.com/jupyterlab/jupyterlab-desktop
website: https://github.com/jupyterlab/jupyterlab-desktop
license: "BSD-3-Clause"
licenseUrl: https://github.com/jupyterlab/jupyterlab-desktop/blob/master/LICENSE
download: https://github.com/jupyterlab/jupyterlab-desktop/releases
macos: "12"
arch: both
homebrew: "jupyterlab-app"
bundles: ['JupyterLab']
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/jupyterlab/jupyterlab-desktop
  - https://github.com/jupyterlab/jupyterlab-desktop/blob/master/LICENSE
  - https://github.com/jupyterlab/jupyterlab-desktop/releases
  - https://github.com/jupyterlab/jupyterlab-desktop/blob/master/python-env-management.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/jupyterlab/jupyterlab-desktop/master/dist-resources/icon.png
    credit: "Project Jupyter Contributors"
    license: "BSD-3-Clause; upstream project asset, Jupyter trademarks retained"
---

Double-click an `.ipynb` notebook or run `jlab` in your terminal to open a JupyterLab workspace in its own Electron-based Mac window. Each window tracks a separate session, and you can restore earlier sessions with their settings from the Welcome Page.

Projects in different folders keep separate configurations, including their Python environment and layout. When you open a file, the file browser uses its parent folder as the root. Launching from the icon opens your home folder unless you change it in Settings. Unlike MATLAB, JupyterLab Desktop is open source under the BSD-3-Clause license.

- Start sessions from the Welcome Page with new notebooks, local folders, or a Connect dialog that detects local JupyterLab servers.
- Launch folders, notebooks, or Python files from the shell with `jlab`, using `--working-dir` for the root folder or `--python-path` for a custom Python environment.
- Connect to a remote server by passing its URL and token to `jlab`.
- Install prebuilt JupyterLab extensions; source extensions that need rebuilding are not supported.

You need macOS 12 or later. Installers cover Apple silicon and Intel. Server-initiated sign-in chains finish inside the app, and browser permissions are refused to content outside the Jupyter server. Recent session details are stored locally as application data.
