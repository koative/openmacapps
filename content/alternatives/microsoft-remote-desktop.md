---
name: Microsoft Remote Desktop
vendor: Microsoft
website: https://learn.microsoft.com/en-us/windows-app/overview
category: Utilities
summary: 'Microsoft''s RDP client for opening Windows PCs, servers and cloud desktops from a Mac, renamed Windows App in 2024.'
sources:
  - https://learn.microsoft.com/en-us/windows-app/overview
  - https://learn.microsoft.com/en-us/windows-app/whats-new?tabs=macos
verified: '2026-12-23'
---

Microsoft Remote Desktop for Mac became Windows App with version 11.0.0 on 19 September 2024. It still opens a Windows PC over RDP without signing in, along with Remote Desktop Services, Azure Virtual Desktop and Windows 365, which need a work or school account.

OpenScreens is the closest replacement built around remote screens. It reaches Windows Pro, Enterprise and Education PCs over RDP, Linux over VNC and other Macs over Screen Sharing. It needs macOS 26, and its RDP sessions carry no sound, files or second display yet. On older Macs, Motty and electerm open RDP and VNC desktops in tabs beside SSH terminals; Motty can also tunnel them through an SSH host. Termstead adds RDP to a client for managing many servers.

RustDesk works without RDP hosting on the PC: a copy runs on each computer and they connect by ID. For Azure Virtual Desktop and Windows 365, stay with Windows App, since none of these replaces it there.
