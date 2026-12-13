# BroadcastReceiver goAsync ANR on Missing PendingResult.finish()

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[BroadcastReceiver goAsync ANR on Missing PendingResult.finish()]**: Calling `BroadcastReceiver.goAsync()` shifts the ~10-second broadcast ANR timer from `onReceive()` return to `PendingResult.finish()`, so throwing an exception before `finish()` or exceeding ~10 seconds in background work still triggers an ANR -> Wrap `goAsync()` background work in `try { ... } finally { pendingResult.finish() }` and delegate any work longer than a few seconds to `WorkManager`.
- **Source Context:** Generic Android BroadcastReceiver goAsync runtime audit
- **Evidence:** Omitting `PendingResult.finish()` in `finally` or exceeding ~10s after `goAsync()` triggers a broadcast ANR
