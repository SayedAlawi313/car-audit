# StrictMode allowThreadDiskReads Without Policy Restore
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[StrictMode allowThreadDiskReads Without Policy Restore]**: Calling `StrictMode.allowThreadDiskReads()` to bypass a known framework disk read without restoring the previous `ThreadPolicy` via `StrictMode.setThreadPolicy(oldPolicy)` in a `finally` block permanently disables disk-read detection on that thread -> Always capture `val oldPolicy = StrictMode.allowThreadDiskReads()` and restore `StrictMode.setThreadPolicy(oldPolicy)` in `finally`.
- **Source Context:** Generic Android StrictMode ThreadPolicy audit
- **Evidence:** Subsequent main-thread disk-read regressions go undetected after an unrestored `StrictMode.allowThreadDiskReads()` call.
