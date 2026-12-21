---
name: "Flux Monitor"
summary: "Runs a local web dashboard for a Mac used as a server, with load, processes, ports, PF firewall rules, Docker, Nginx and logs."
category: "Developer tools"
tags:
  - system-monitor
  - monitoring
  - processes
  - ports
  - firewall
  - docker
  - remote-control
  - menu-bar
repository: "https://github.com/chentao1006/FluxMonitor"
website: "https://flux.ct106.com/"
license: "MIT"
licenseUrl: "https://github.com/chentao1006/FluxMonitor/blob/main/LICENSE"
download: "https://github.com/chentao1006/FluxMonitor/releases/latest"
macos: "12.4"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-19"
verified: "2026-12-21"
sources:
  - "https://github.com/chentao1006/FluxMonitor"
  - "https://github.com/chentao1006/FluxMonitor/blob/main/LICENSE"
  - "https://github.com/chentao1006/FluxMonitor/releases/tag/v1.5.4"
  - "https://github.com/chentao1006/FluxMonitor/pull/11"
  - "https://github.com/koative/openmacapps/issues/135"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chentao1006/FluxMonitor/releases/download/v1.5.4/FluxMonitor.dmg
    credit: Flux Monitor contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Flux Monitor starts a web server from its menu bar item and serves a dashboard you open in a browser on the Mac or on another device. It shows CPU, memory, disk and network load, lists processes and listening ports, and frees a port by ending the process that holds it. Further pages edit PF firewall rules, LaunchAgents and LaunchDaemons, Docker containers and images, Nginx sites, system logs and configuration files. A terminal page runs shell commands. An optional assistant sends logs or settings to an OpenAI-compatible service with your own key, and the menu bar app can publish the dashboard at a public InstaTunnel address for the Flux Remote apps on iPhone and Android.

Version 1.5.4 is a universal build for macOS 12.4 or later, signed with a Developer ID and notarized, and it installs signed Sparkle updates. It runs on an installed Node.js, or downloads Node.js 20.11.1 without checking a checksum. The server listens only on this Mac at port 4210 behind one username and password, and each install signs its logins with its own random key. Turning on Allow LAN access opens the port to your network, where anyone who logs in can run shell commands as you. The firewall page installs, after one administrator prompt, a root helper, two LaunchDaemons and a sudo rule that lets your account run the helper without a password. Other pages ask for your sudo password in the browser. The menu bar app sends launch and daily usage events to Aptabase with no setting to stop them, and the tunnel option downloads its InstaTunnel binary without verifying it.
