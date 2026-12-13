# Global Activity Lifecycle Tracking via Application.registerActivityLifecycleCallbacks

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Global Activity Lifecycle Tracking via Application.registerActivityLifecycleCallbacks]**: Duplicating analytics, foreground/background counters, or SDK hooks across individual `BaseActivity` subclasses misses third-party or library activities -> Register a single `Application.ActivityLifecycleCallbacks` in `Application.onCreate()` to observe all activities in the process uniformly.
- **Source Context:** Generic Android Application.ActivityLifecycleCallbacks audit
- **Evidence:** `BaseActivity` subclasses miss third-party/library activities, whereas `registerActivityLifecycleCallbacks` observes all activities in the process
