---
name: ngrok
vendor: ngrok, Inc.
website: https://ngrok.com/
category: Developer tools
summary: Gives a server on your own computer a public web address, with a command-line agent, access rules and a view of the traffic.
sources:
  - https://ngrok.com/
  - https://github.com/fatedier/frp
verified: '2026-12-23'
---

Run one ngrok command and a web server on your Mac gets a public address, which is handy for testing webhooks or showing work to a client. The traffic passes through ngrok's network, where you can inspect each request and response. On the Mac it is a command-line tool with a web dashboard.

Both apps below are windows for frp, an open-source tunnel, and share one condition: you need an frp server with a public address, either your own or one you trust. MoonProxy is the easier start. It bundles the frp client, publishes TCP, UDP, HTTP and HTTPS ports, and checks that each local port still answers. Frpc-Desktop suits larger setups, with batches of ports, peer-to-peer XTCP proxies and import of an existing `frpc.toml`; its documentation is in Chinese.

Neither hands you a ready-made address or shows each request the way ngrok does. Without a server to run frp on, ngrok remains the shorter route.
