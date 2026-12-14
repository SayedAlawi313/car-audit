# DisplayManager DisplayListener Unregister Leak
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[DisplayManager DisplayListener Unregister Leak]**: Registering DisplayManager.registerDisplayListener() without unregistering on component destruction -> Unregister display listeners in onStop or onDestroy to prevent activity context leaks across display metrics or orientation updates.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
