# Lifecycle launchWhenResumed Deprecation
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Coroutines Lifecycle]**: Using the deprecated `launchWhenResumed` API -> Suspends execution instead of cancelling the coroutine, wasting memory resources in the background; migrate to `repeatOnLifecycle(Lifecycle.State.RESUMED)`.
- **Source Context:** Generic Android Lifecycle coroutines audit
- **Evidence:** `androidx.lifecycle.repeatOnLifecycle` safely cancels and restarts jobs, preventing background resource leaks.
