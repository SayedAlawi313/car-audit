# CustomTabsClient Missing unbindService Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CustomTabsClient Missing unbindService Leak]**: Calling `CustomTabsClient.bindCustomTabsService()` in `onStart()`/`onCreate()` without calling `context.unbindService(connection)` in `onStop()`/`onDestroy()` leaks the `CustomTabsServiceConnection` -> Pair every `bindCustomTabsService()` with `unbindService()` on lifecycle teardown, and check `CustomTabsClient.getPackageName()` before binding so devices without a Custom Tabs provider do not fail.
- **Source Context:** Generic Android Custom Tabs service-binding audit
- **Evidence:** `ServiceConnectionLeaked` thrown on `Activity` destroy when `CustomTabsServiceConnection` is not unbound.
