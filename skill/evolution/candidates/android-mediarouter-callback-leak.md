# MediaRouter Callback Leak on Lifecycle Teardown
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[MediaRouter Callback Leak on Lifecycle Teardown]**: Calling `MediaRouter.getInstance(context).addCallback()` in `onStart()` without calling `removeCallback()` in `onStop()` keeps active route-discovery scanning running in the background and leaks `Activity`/`Fragment` references -> Pair every `addCallback()` in `onStart()` with `mediaRouter.removeCallback(callback)` in `onStop()`.
- **Source Context:** Generic AndroidX MediaRouter route-discovery audit
- **Evidence:** Unremoved `MediaRouter.Callback` continues battery-draining route scanning and retains destroyed `Activity` instances.
