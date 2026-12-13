# ViewModel Process Death State Loss Without SavedStateHandle.getStateFlow

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[ViewModel Process Death State Loss Without SavedStateHandle.getStateFlow]**: Storing transient UI state (search queries, filters, selected IDs) only in `MutableStateFlow` inside a `ViewModel` survives configuration changes but is wiped on system-initiated process death -> Back lightweight UI state with `savedStateHandle.getStateFlow(key, initialValue)` so it persists in the `SavedStateRegistry` `Bundle` across process death.
- **Source Context:** Generic Android ViewModel SavedStateHandle runtime audit
- **Evidence:** Plain `MutableStateFlow` in `ViewModel` loses transient UI state on system-initiated process death unless backed by `SavedStateHandle.getStateFlow()`
