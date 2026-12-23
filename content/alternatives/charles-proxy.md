---
name: Charles
vendor: XK72
website: https://www.charlesproxy.com/
category: Developer tools
summary: A web debugging proxy that records HTTP and HTTPS traffic from your computer and shows each request and response.
sources:
  - https://www.charlesproxy.com/
  - https://www.charlesproxy.com/overview/features/
verified: '2026-12-23'
---

Charles sits between your Mac and the internet and records what passes: requests, responses, headers and cookies, including HTTPS once you trust its certificate. Developers use it to see why an app or a page misbehaves, and to imitate a slow connection.

HTTP Toolkit is the one to try first. It captures from a browser, terminal, Docker container or phone you pick, instead of the whole system, and breakpoints let you edit a request on its way. Automatic rewrite rules and HAR export belong to its paid tier. ProxyAudit exports HAR files and replays edited requests, and serves its certificate to a phone, but it is an early release aimed at security testing.

TrayceGUI fits one case: services in local Docker containers. It reads their traffic without a proxy or certificate and cannot change it. ProxyPin captures from the Mac or from a phone you pair with a QR code, and can rewrite or block requests. Generate a new certificate in it before you decrypt HTTPS, because every copy starts with the same one.

None of the four is documented as slowing a connection down the way Charles does.
