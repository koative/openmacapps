---
name: "Hearth"
summary: "Manages Docker through Colima, Kubernetes contexts, local databases, runtimes and AI agent configs from one desktop window."
category: "Developer tools"
tags:
  - docker
  - kubernetes
  - development
  - developer-utilities
  - cross-platform
alternativeTo:
  - docker-desktop
repository: "https://github.com/Blinks44/hearth"
website: "https://hearth.moduix.dev"
license: "MIT"
licenseUrl: "https://github.com/Blinks44/hearth/blob/main/LICENSE"
download: "https://github.com/Blinks44/hearth/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "blinks44/tap/hearth"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Blinks44/hearth"
  - "https://github.com/Blinks44/hearth/blob/main/LICENSE"
  - "https://github.com/Blinks44/hearth/releases/tag/v1.3.2"
  - "https://hearth.moduix.dev"
  - "https://github.com/Blinks44/homebrew-tap/blob/main/Casks/hearth.rb"
  - "https://www.docker.com/products/docker-desktop/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Blinks44/hearth/blob/main/resources/icon.png
    credit: Hearth contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hearth gathers the parts of a local development setup into one window: containers, Kubernetes clusters, databases, language runtimes, dev servers and the config of AI coding agents. It works through the tools you already have installed, such as Colima, Docker, kubectl, mise, pyenv and Homebrew, instead of shipping its own engines.

- The Docker section sets up Colima on the Mac, sizes its VM, and lists Compose-grouped containers with logs, a shell, images, volumes and networks.
- Kubernetes browsing covers every context in your kubeconfig, with pods, deployments, Helm releases, logs and port-forwards. It can also create local kind clusters.
- A runtimes view compares what is installed, what a new terminal finds on PATH, and what each project asks for in files like `.nvmrc` or `mise.toml`.
- AI pages track usage limits for coding agents, list MCP servers across clients, and flag tokens stored in plain text.

Changes to your shell or system are shown as a plan with a diff and a `.bak` backup before they run. A menu bar popover offers quick stop and restart buttons for containers, databases and dev servers.

Docker Desktop bundles its own engine and VM. Hearth leaves the engine to Colima and adds the surrounding Kubernetes, database and runtime tools in the same window.

Separate disk images exist for Apple silicon and Intel, declaring macOS 12 or later. They are ad hoc signed rather than notarized, so the first launch needs Open Anyway in System Settings. The same app runs on Windows and Linux.
