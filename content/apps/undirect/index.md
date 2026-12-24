---
name: Undirect
summary: Stops web pages in Safari from opening ad tabs, hijacking clicks and redirecting you elsewhere.
category: Internet
tags:
  - safari-extension
  - popup-blocker
  - content-blocking
  - privacy
repository: https://github.com/kengomatsuo/undirect
website: https://undirect.matsuokengo.com/
license: GPL-3.0
licenseUrl: https://github.com/kengomatsuo/undirect/blob/main/LICENSE
download: https://apps.apple.com/app/id6810513194
macos: "15"
freeDownload: false
featured: false
added: '2026-12-24'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/kengomatsuo/undirect
  - https://github.com/kengomatsuo/undirect/blob/main/LICENSE
  - https://github.com/kengomatsuo/undirect/blob/main/project.yml
  - https://apps.apple.com/app/id6810513194
  - https://undirect.matsuokengo.com/
  - https://undirect.matsuokengo.com/privacy/
assets:
  - path: ./assets/icon.png
    source: https://github.com/kengomatsuo/undirect/blob/c9895f58974c93fffd50695627be36195719181e/web/undirect-app-icon.png
    credit: Kenneth Fang (Undirect)
    license: GPL-3.0; upstream app icon, trademarks retained
---

Undirect is for sites where a click on Play or on a link opens an advertisement instead. Open such a site in Safari, click Undirect in the toolbar and switch it on there. From then on your click goes to the thing you pressed.

Safari already blocks windows that open by themselves. Ad scripts get around that by waiting for a click and using it. The extension watches for the usual tricks:

- an invisible layer over the page that catches the click;
- a link that is swapped while you press it;
- a blank tab opened to cover a change of address in the first one;
- a page that sends you somewhere else when you press Back.

It keeps a list of the destinations it finds. You can allow or block each one, on a single site or everywhere, which helps when a sign-in window is stopped by mistake. The app that comes with the extension shows the same list.

Undirect does not remove ordinary ads from a page, so it runs beside an ad blocker and does not replace one. Stopping a page that redirects on its own, or when you press Back, needs Safari 26.2 or later.

The extension can only work where Safari lets it read the page, so it asks for access to every site. The developer says it has no server and collects nothing. The Report button opens a public GitHub issue that includes the site's address, and you submit it yourself.

The Mac version needs macOS 15 or later. It is a paid download from the App Store, and the same purchase covers the iPhone and iPad.
