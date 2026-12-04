---
name: Burp Suite
vendor: PortSwigger
website: https://portswigger.net/burp
category: Privacy & security
summary: A web security testing toolkit built around an intercepting proxy, with tools to replay, fuzz and scan requests for vulnerabilities.
sources:
  - https://portswigger.net/burp
verified: '2026-12-05'
---

Burp Suite is PortSwigger's toolkit for testing the security of web applications. Its proxy holds browser traffic so a tester can read and change each request, and further tools resend, fuzz and scan those requests for vulnerabilities. The free Community Edition carries the manual tools, the Professional edition adds the automated scanner, and neither edition is open source.

ProxyAudit follows Burp's layout closely, with Intercept, Repeater, Intruder, a site map and Collaborator, and it hands endpoint audits to a Claude agent. HTTP Toolkit is an intercepting proxy built for debugging rather than attacks. It catches traffic from browsers, terminals and Android or iOS apps, pauses requests at breakpoints and resends edited ones, but it has no fuzzer or vulnerability scanner.
