# JobInfo.Builder.setMinimumLatency() Combined With setPeriodic()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Never call `setMinimumLatency()` or `setOverrideDeadline()` on a `JobInfo.Builder` that has `setPeriodic()` configured.
- **Source Context:** Android `JobInfo.Builder.setMinimumLatency()` (API 21+).
- **Evidence:** Combining `setMinimumLatency()` or `setOverrideDeadline()` with `setPeriodic()` throws `IllegalArgumentException: Can't call setMinimumLatency() on a periodic job`.
