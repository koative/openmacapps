---
name: "KeyStore Explorer"
summary: "A graphical tool for Java keystores, keys, certificates and CSRs that replaces the keytool and jarsigner command lines."
category: "Developer tools"
tags: ["certificates", "java", "encryption", "cross-platform"]
repository: "https://github.com/kaikramer/keystore-explorer"
website: "https://keystore-explorer.org"
license: "GPL-3.0"
licenseUrl: "https://github.com/kaikramer/keystore-explorer/blob/main/LICENSE"
download: "https://keystore-explorer.org/downloads.html"
arch: both
homebrew: "keystore-explorer"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/kaikramer/keystore-explorer", "https://github.com/kaikramer/keystore-explorer/blob/main/LICENSE", "https://keystore-explorer.org/downloads.html", "https://github.com/kaikramer/keystore-explorer/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/kaikramer/keystore-explorer/blob/main/kse/icons/kse.icns", "credit": "KeyStore Explorer contributors", "license": "GPL-3.0; upstream project asset, trademarks retained"}]
---

Manage Java keystores, keys, and certificates in a window instead of typing keytool and jarsigner flags. KeyStore Explorer creates, opens, saves, and converts PKCS#12, JKS, JCEKS, BKS, BCFKS, and UBER keystores. You can rename, delete, cut, copy, or paste entries, update keystore and entry passwords, and append certificates to existing key pair chains.

Running from source requires JRE 17 or higher, and building with Gradle needs JDK 17 or higher. On Mac, separate disk images are published for Apple silicon and Intel machines. The build is regularly tested with Java 17, 21, and 25.

For keys and certificates, it generates RSA, ECC, DSA, ML-DSA, ML-KEM, and SLH-DSA key pairs with self-signed X.509 certificates and custom extensions. It builds CRLs, inspects X.509 V3 extensions, and creates, views, or signs CSRs in PKCS #10 and SPKAC formats. You can import and export items in DER, PEM, PKCS#7, PKCS#8, PKCS#12, OpenSSL, Microsoft PVK, SPC, and PKI Path formats.

It also signs and verifies JAR files and CMS/PKCS #7 files, configures a CA Certs keystore, and includes a password manager for keystore credentials. Releases ship under the GPL-3.0 license, with interface translations coordinated on Weblate.
