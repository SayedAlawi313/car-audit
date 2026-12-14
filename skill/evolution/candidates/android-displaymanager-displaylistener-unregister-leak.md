# DisplayManager DisplayListener Unregister Leak
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[DisplayManager DisplayListener Unregister Leak]**: Registering DisplayManager.registerDisplayListener() without unregistering on component destruction -> Unregister display listeners in onStop or onDestroy to prevent activity context leaks across display metrics or orientation updates.
- **Source Context:** Generic Android DisplayManager multi-display and foldable audit
- **Evidence:** Un-unregistered DisplayListener instances retain references to host activity contexts in system DisplayManagerService, preventing garbage collection.
