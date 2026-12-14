# ProcessLifecycleOwner Delayed ON_STOP Signal
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[ProcessLifecycleOwner Delayed ON_STOP Signal]**: Assuming `ProcessLifecycleOwner` dispatches `Lifecycle.Event.ON_STOP` immediately when the user backgrounds the app causes a ~700ms race window (intentional configuration-change debounce) where backgrounding logic or session locks may not run before process suspension -> Do not rely on `ProcessLifecycleOwner` for sub-second security locks or synchronous flush; use `ActivityLifecycleCallbacks` or `onStop()` on the foreground `Activity` when immediate detection is required.
- **Source Context:** Generic Android ProcessLifecycleOwner background-detection audit
- **Evidence:** `ProcessLifecycleOwner` delays `ON_STOP` by `TIMEOUT_IN_MS` (700ms) after the last `Activity` stops to filter out rotation.
