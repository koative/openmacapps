---
name: Google Authenticator
vendor: Google
website: https://support.google.com/accounts/answer/1066447
category: Privacy & security
summary: A phone app that generates the one-time codes sites ask for during two-step verification, with optional sync through a Google Account.
sources:
  - https://support.google.com/accounts/answer/1066447
  - https://apps.apple.com/us/app/google-authenticator/id388497605
verified: '2026-12-05'
onMac: false
---

Google Authenticator shows the six-digit codes that sites ask for during two-step verification, and it keeps working without a network connection once an account is added. Signing in with a Google Account syncs the codes between devices, and an export QR code moves them to a new phone. Google publishes it for Android, iPhone and iPad only, and the App Store version is not offered for Macs.

Ente Auth comes closest, since it also syncs codes between devices, here with end-to-end encryption and a desktop build for the Mac. GlassOTP sits in the menu bar and reads Google Authenticator's export QR codes along with backups from other apps. Mactokio imports the same bulk export, then keeps the secrets encrypted on one Mac with no sync. NotchOTP drops its list of codes from the MacBook notch when you press a shortcut.
