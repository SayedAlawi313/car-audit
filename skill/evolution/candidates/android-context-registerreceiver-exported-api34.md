# Context.registerReceiver() Missing RECEIVER_EXPORTED/RECEIVER_NOT_EXPORTED Crash on API 34+

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Pass `Context.RECEIVER_EXPORTED` or `Context.RECEIVER_NOT_EXPORTED` (or use `ContextCompat.registerReceiver()`) when registering runtime `BroadcastReceiver`s for non-system broadcasts on apps targeting API 34+.
- **Source Context:** Android 14 (API 34+) runtime `BroadcastReceiver` registration via `Context.registerReceiver()`.
- **Evidence:** Calling `Context.registerReceiver()` for non-system broadcasts on API 34+ without specifying `RECEIVER_EXPORTED` or `RECEIVER_NOT_EXPORTED` throws `SecurityException` at runtime.
