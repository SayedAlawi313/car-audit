# ContentResolver ContentObserver Memory Leak Without Lifecycle Unregistration

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[ContentResolver ContentObserver Memory Leak Without Lifecycle Unregistration]**: Calling `contentResolver.registerContentObserver()` without a matching `unregisterContentObserver()` leaks the observer (and any captured Activity/Fragment) because `ContentResolver` holds a strong reference -> Pair `registerContentObserver()` in `onResume()` with `unregisterContentObserver()` in `onPause()`, or wrap it in `callbackFlow { ... awaitClose { unregisterContentObserver(observer) } }`.
- **Source Context:** Generic Android ContentResolver ContentObserver lifecycle audit
- **Evidence:** `ContentResolver` holds a strong reference to registered `ContentObserver`s, leaking Activity/Fragment instances when `unregisterContentObserver()` is omitted
