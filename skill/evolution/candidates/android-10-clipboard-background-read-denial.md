# Android 10+ Clipboard Background Read Denial
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Android 10+ Clipboard Background Read Denial]**: Reading `clipboardManager.primaryClip` from a background Service/Worker without window focus silently returns `null` -> Read clipboard only in `Activity.onResume()` with focus, or use `SmsRetriever` for OTPs.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
