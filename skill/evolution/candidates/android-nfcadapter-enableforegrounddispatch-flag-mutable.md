# NfcAdapter.enableForegroundDispatch() PendingIntent FLAG_IMMUTABLE Stripping Tag Extras

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Use `PendingIntent.FLAG_MUTABLE` (rather than `FLAG_IMMUTABLE`) for the `PendingIntent` passed to `NfcAdapter.enableForegroundDispatch()` on API 31+.
- **Source Context:** Android `NfcAdapter.enableForegroundDispatch()` on API 31+ (`PendingIntent` mutability requirement).
- **Evidence:** Passing `PendingIntent.FLAG_IMMUTABLE` prevents the system from populating `EXTRA_TAG` and other NFC extras on the delivered `Intent`, causing foreground NFC tag reads to receive empty intents.
