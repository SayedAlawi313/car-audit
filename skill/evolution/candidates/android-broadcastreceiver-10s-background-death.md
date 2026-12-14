# `BroadcastReceiver` 10s background death
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[`BroadcastReceiver` 10s background death]**: - **`BroadcastReceiver` 10s background death**: Running network/DB work synchronously in `onReceive()` or exceeding `goAsync()`'s 10s window triggers `Broadcast of Intent` ANRs; use `goAsync()` with `pendingResult.finish()` in `finally` for <10s tasks or `WorkManager` for longer work.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
