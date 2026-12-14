# In-App Updates Listener Leak
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[In-App Updates]**: Implementing the FLEXIBLE update flow without unregisterListener -> Causes severe memory leaks if InstallStateUpdatedListener outlives the Activity; always unregister on destroy.
- **Source Context:** Generic Android Play Core App Update audit
- **Evidence:** Stale listeners hold implicit references to UI contexts preventing garbage collection.
