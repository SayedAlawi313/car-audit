# Context.bindService() Missing unbindService() Causing ServiceConnectionLeaked

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `Context.bindService()` with a matching `Context.unbindService()` in `onStop()` or `onDestroy()` (guarded by a bound-state flag).
- **Source Context:** Android `Context.bindService()` and `unbindService()` (all Android API levels).
- **Evidence:** Failing to call `unbindService()` before the `Activity` or `Service` is destroyed throws `ServiceConnectionLeaked` and keeps the bound service alive unnecessarily.
