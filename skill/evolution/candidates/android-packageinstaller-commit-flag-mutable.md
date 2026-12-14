# PackageInstaller.Session.commit() PendingIntent FLAG_IMMUTABLE Stripping Status Extras

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Use `PendingIntent.FLAG_MUTABLE` (rather than `FLAG_IMMUTABLE`) for the `IntentSender` passed to `PackageInstaller.Session.commit()` on API 31+.
- **Source Context:** Android `PackageInstaller.Session.commit()` on API 31+ (`PendingIntent` mutability requirement).
- **Evidence:** Passing `PendingIntent.FLAG_IMMUTABLE` prevents the system from populating `EXTRA_STATUS` and `EXTRA_STATUS_MESSAGE` on the callback `Intent`.
