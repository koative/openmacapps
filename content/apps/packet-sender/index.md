---
name: "Packet Sender"
summary: "Sends and receives TCP, UDP and SSL packets and HTTP requests for testing network devices and services."
category: "Developer tools"
tags: ["network", "testing", "http", "developer-utilities", "cross-platform"]
repository: "https://github.com/dannagle/PacketSender"
website: "https://packetsender.com"
license: "GPL-2.0"
licenseUrl: "https://github.com/dannagle/PacketSender/blob/master/LICENSE"
download: "https://github.com/dannagle/PacketSender/releases"
homebrew: "packetsender"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/dannagle/PacketSender", "https://github.com/dannagle/PacketSender/blob/master/LICENSE", "https://github.com/dannagle/PacketSender/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/dannagle/PacketSender/blob/master/src/psicons.iconset/icon_256x256.png", "credit": "NagleCode, LLC", "license": "GPL-2.0; upstream project asset, trademarks retained"}]
---

When debugging a network device, you enter a target, port, protocol, and ASCII or hex payload, then send it once or on a timer and watch the reply. You can save packets from the traffic log, load a file into the hex field, or script sends from the command line.

By default, Packet Sender ignores all SSL certificate errors, including expired or self-signed certs and wrong hostnames, and finishes connecting anyway. Built-in servers bind to IPv4 or IPv6, never both at once, and the GUI hex field stops at 10,922 bytes. IPv4 multicast and the UDP traffic generator are experimental; joining multicast drops IPv6 support until you switch back.

At launch, UDP, TCP, and SSL servers open on random ports, and you can bind extra ports or a specific interface. The app also sends HTTP and HTTPS requests, builds Wake-on-LAN packets, calculates IPv4 subnets, and opens persistent TCP or SSL windows. Up to five smart responses reply automatically using macros like date, counter, or UUID.

On Mac, Packet Sender uses native SSL libraries. Placing `portablemode.txt` in `PacketSender.app/Contents/MacOS` stores settings and keys there instead of `Library/Application Support`. You can optionally save, retrieve, or share packet sets through the free Packet Sender Cloud service, which uses public URLs for sharing.
