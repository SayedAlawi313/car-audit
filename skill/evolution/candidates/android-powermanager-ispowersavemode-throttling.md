# PowerManager isPowerSaveMode Background Throttling
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[PowerManager isPowerSaveMode Background Throttling]**: Running high-frequency polling, location updates, or heavy background syncs without checking `PowerManager.isPowerSaveMode` (and listening to `ACTION_POWER_SAVE_MODE_CHANGED`) leads to OS-enforced network restrictions and deferred jobs under Battery Saver -> Check `powerManager.isPowerSaveMode`, reduce background refresh cadence, and defer non-critical syncs when Battery Saver is active.
- **Source Context:** Generic Android PowerManager Battery Saver audit
- **Evidence:** Background network requests fail or jobs are deferred while `PowerManager.isPowerSaveMode` is `true`.
