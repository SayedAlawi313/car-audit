# WifiManager WifiLock Missing Reference Counting and Release
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[WifiManager WifiLock Missing Reference Counting and Release]**: Acquiring a `WifiManager.WifiLock` without calling `release()` in `finally` or `onDestroy()` keeps the Wi-Fi radio awake and drains battery, while calling `release()` more times than `acquire()` on a reference-counted lock throws `RuntimeException: WifiLock under-locked` -> Set `setReferenceCounted(false)` if idempotent acquire/release is needed, and guard `if (wifiLock.isHeld) wifiLock.release()` in teardown.
- **Source Context:** Generic Android WifiManager WifiLock power-management audit
- **Evidence:** `RuntimeException: WifiLock under-locked` on double `release()` or battery drain when `WifiLock` is never released.
