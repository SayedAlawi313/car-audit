# NfcAdapter.getDefaultAdapter() Returning null on Devices Without NFC

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Always null-check `NfcAdapter.getDefaultAdapter(context)` before calling `isEnabled()` or `enableForegroundDispatch()`.
- **Source Context:** Android `NfcAdapter.getDefaultAdapter()` (API 10+).
- **Evidence:** `NfcAdapter.getDefaultAdapter(context)` returns `null` on tablets, emulators, and devices without NFC hardware, causing `NullPointerException` if dereferenced directly.
