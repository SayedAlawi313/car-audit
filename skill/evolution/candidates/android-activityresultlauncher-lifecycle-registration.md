# ActivityResultLauncher Registration After STARTED Throws IllegalStateException

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[ActivityResultLauncher Registration After STARTED Throws IllegalStateException]**: Calling `registerForActivityResult()` inside a click listener, observer callback, or after `Lifecycle.State.STARTED` throws `IllegalStateException: LifecycleOwner is attempting to register while current state is RESUMED` -> Register all `ActivityResultLauncher`s unconditionally as class-level properties or in `onCreate()`, and only invoke `.launch(...)` inside event handlers.
- **Source Context:** Generic Android ActivityResultLauncher lifecycle runtime audit
- **Evidence:** Calling `registerForActivityResult()` after `Lifecycle.State.STARTED` throws `IllegalStateException: LifecycleOwner is attempting to register while current state is RESUMED`
