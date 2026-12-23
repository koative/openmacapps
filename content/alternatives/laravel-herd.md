---
name: Laravel Herd
vendor: Beyond Code
website: https://herd.laravel.com/
category: Developer tools
summary: A local development environment for PHP and Laravel that bundles PHP, nginx, DNS and Node.js and serves folders as .test sites.
sources:
  - https://herd.laravel.com/
  - https://herd.laravel.com/docs/macos
verified: '2026-12-23'
---

Laravel Herd sets up a Mac for PHP work in one install. It ships its own PHP, nginx, dnsmasq and Node.js, serves each project folder at a `.test` address, and lets every site use a different PHP version. Databases and mail testing are part of Herd Pro. It needs macOS 14.6 and Apple silicon.

FlyEnv is the broader replacement. It installs PHP, Node.js, Python, web servers and databases such as MySQL and PostgreSQL directly on the Mac, pins versions per project, and gives local sites a domain and certificate. PHP Monitor takes the lighter route: a menu for Homebrew's PHP and Laravel Valet that switches versions, adds sites and manages services. It has no database or web server of its own, and it relies on Homebrew.

NKS WebDev Console suits sites that need Apache or Caddy. It sets PHP limits and Xdebug per site and can import the settings of MAMP PRO.

Herd requires Apple silicon, and so does NKS WebDev Console; FlyEnv and PHP Monitor also run on Intel Macs. Herd's Tinker window, profiler and links to Laravel Forge and Laravel Cloud stay with Herd.
