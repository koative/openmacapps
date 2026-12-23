---
name: Fiddler
vendor: Progress Telerik
website: https://www.telerik.com/fiddler
category: Developer tools
summary: A web debugging proxy for capturing, inspecting, changing and replaying HTTP traffic, sold today as Fiddler Everywhere.
sources:
  - https://www.telerik.com/fiddler
  - https://www.telerik.com/fiddler/fiddler-classic
  - https://www.telerik.com/fiddler/fiddler-everywhere
verified: '2026-12-23'
---

Two products share the name. Fiddler Classic runs on Windows only, is in maintenance mode and is limited to non-commercial use. Fiddler Everywhere is the version for the Mac: a subscription app that captures HTTP, WebSocket and gRPC traffic, applies saved rules and shares sessions with a team.

Coming from Classic, HTTP Toolkit is the easiest move. You choose a browser, terminal or device to intercept, read each exchange and pause it at a breakpoint to change it. Automatic rules that answer or rewrite traffic need the paid tier. ProxyAudit covers editing, replaying and comparing requests, with tools meant for security tests on sites you have permission to probe.

TrayceGUI decodes gRPC with your protobuf files, but it sees only Docker containers on your Mac and cannot change what passes. Fiddler Everywhere's sharing of sessions and rules inside a team has no direct replacement here.
