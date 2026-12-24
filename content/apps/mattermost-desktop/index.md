---
name: "Mattermost Desktop"
summary: "The desktop app for Mattermost team chat, with several servers in one window, notifications and unread badges."
category: "Internet"
tags:
  - chat
  - messaging
  - self-hosted
  - cross-platform
alternativeTo:
  - slack
  - microsoft-teams
repository: https://github.com/mattermost/desktop
website: https://mattermost.com
license: "Apache-2.0"
licenseUrl: https://github.com/mattermost/desktop/blob/master/LICENSE.txt
download: https://mattermost.com/apps/
macos: "14"
arch: both
homebrew: "mattermost"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/mattermost/desktop
  - https://github.com/mattermost/desktop/blob/master/LICENSE.txt
  - https://mattermost.com/apps/
  - https://apps.apple.com/app/mattermost-desktop/id1614666244
  - https://github.com/mattermost/desktop/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/mattermost/desktop/blob/master/src/assets/icon.icns
    credit: "Mattermost, Inc."
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

If your team runs more than one Mattermost server, this Electron client keeps them together in a single window. On first launch, you enter a server name and URL to connect.

Unlike Slack, Mattermost Desktop is open source under the Apache-2.0 license. The repository provides builds for macOS, Windows, and Linux.

- Switches between multiple Mattermost servers from a server dropdown menu.
- Gives Channels, Boards, and Playbooks their own dedicated tabs inside the window.
- Shows desktop notifications and badges for unread channels and mentions while running in the background.
- Opens Mattermost links directly in the app through deep linking.

The client connects over the network to a Mattermost server and cannot work without an existing server URL and account. Configuration is saved locally in your Application Support directory, or in a custom folder passed with the data-dir argument. Mattermost Desktop requires macOS 14 or later and ships universal, Apple silicon, and Intel builds on GitHub, plus a Mac App Store version. Organizations can also follow the deployment docs to distribute pre-configured builds.
